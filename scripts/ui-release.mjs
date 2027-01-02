import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {readFileSync} from 'node:fs'

const stable=/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/
export function validateVersion(version){
 assert.equal(typeof version,'string')
 assert.match(version,stable)
 assert.ok(version.split('.').every(n=>Number.isSafeInteger(Number(n))))
 return version
}

export function checkBump(base,version){
 const old=validateVersion(base).split('.').map(Number)
 const next=validateVersion(version).split('.').map(Number)
 const i=next.findIndex((n,j)=>n!==old[j])
 assert.ok(i>=0 && next[i]===old[i]+1 && next.slice(i+1).every(n=>n===0),
  'Expected a patch, minor or major UI version bump')
}

export function candidate(pkg,pending,pin){
 const version=validateVersion(pkg.uiVersion)
 assert.equal(pending.base,version)
 const file='tubatek-ui-'+version+'.tgz'
 const digest=pin.slice(0,64)
 assert.match(digest,/^[a-f0-9]{64}$/)
 assert.equal(pin,digest+'  '+file+'\n')
 return {version,file,digest,tag:'v'+version,modules:pending.modules}
}

export function compareBase(base,current,required){
 if(!required && base.version===current.version){
  assert.equal(base.digest,current.digest,'Changed archive requires a version bump')
  return
 }
 checkBump(base.version,current.version)
 assert.notEqual(base.digest,current.digest)
 assert.deepEqual(current.modules,{})
}

export function checkApproval(ui,{TAG,APPROVED,REVISION,GITHUB_SHA}){
 if(!TAG && !APPROVED && !REVISION)return false
 assert.equal(TAG,ui.tag)
 assert.equal(APPROVED,ui.digest)
 assert.match(REVISION,/^[0-9a-f]{40}$/)
 assert.equal(REVISION,GITHUB_SHA)
 assert.deepEqual(ui.modules,{})
 return true
}

export function checkRegistry(version,metadata){
 assert.equal(metadata.name,'@tubatek/ui')
 const versions=Object.keys(metadata.versions).filter(v=>stable.test(v))
 assert.ok(versions.length,'Expected published stable versions')
 if(Object.hasOwn(metadata.versions,version))return false
 const parts=validateVersion(version).split('.').map(Number)
 for(const v of versions){
  const previous=validateVersion(v).split('.').map(Number)
  const i=parts.findIndex((n,j)=>n!==previous[j])
  assert.ok(parts[i]>previous[i],'Would downgrade latest')
 }
 return true
}

export function checkMain(sha,tip,runs,pulls){
 assert.equal(sha,tip)
 const run=runs.find(r=>r.head_sha===sha && r.head_branch==='main' && r.event==='push')
 assert.equal(run?.conclusion,'success','Expected green main push CI')
 assert.ok(pulls.some(p=>p.merged_at && p.base.ref==='main' && p.merge_commit_sha===sha),
  'Expected the merged version PR')
}

const command=(name,...args)=>execFileSync(name,args,{encoding:'utf8'})
function load(ref){
 const read=file=>ref?command('git','show',ref+':'+file):readFileSync(file,'utf8')
 return candidate(JSON.parse(read('package.json')),JSON.parse(read('.github/ui-unreleased.json')),read('.github/npm-release.sha256'))
}

if(import.meta.main){
 const ui=load()
 const env=process.env
 if(process.argv[2]==='preflight'){
  assert.equal(env.GITHUB_EVENT_NAME,'workflow_dispatch')
  assert.equal(env.GITHUB_REF,'refs/heads/main')
  assert.equal(env.GITHUB_REPOSITORY,'tubatek/design-system')
  assert.ok(checkApproval(ui,env))
  compareBase(load('HEAD^1'),ui,true)
  const api=path=>JSON.parse(command('gh','api','repos/tubatek/design-system/'+path))
  const sha=env.GITHUB_SHA
  const runs=api('actions/workflows/npm-publish.yml/runs?branch=main&event=push&head_sha='+sha)
  checkMain(sha,api('commits/main').sha,runs.workflow_runs,api('commits/'+sha+'/pulls'))
  const response=await fetch('https://registry.npmjs.org/@tubatek%2fui',{redirect:'error'})
  assert.equal(response.status,200)
  const upload=checkRegistry(ui.version,await response.json())
  if(!upload)console.error('Already published. Skipping release and upload.')
  console.log('upload='+upload)
 }else{
  if(env.GITHUB_EVENT_NAME==='pull_request'){
   assert.match(env.BASE_SHA,/^[a-f0-9]{40}$/)
   compareBase(load(env.BASE_SHA),ui,false)
  }
  console.log('version='+ui.version)
  console.log('file='+ui.file)
  console.log('tag='+ui.tag)
  console.log('approved='+checkApproval(ui,env))
 }
}
