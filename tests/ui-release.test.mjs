import test from 'node:test'
import assert from 'node:assert/strict'
import {candidate,checkApproval,checkBump,checkMain,checkRegistry,compareBase,validateVersion} from '../scripts/ui-release.mjs'

const version='2.10.0'
const digest='a'.repeat(64)
const pin=digest+'  tubatek-ui-'+version+'.tgz\n'
const pending={base:version,modules:{}}
const ui=candidate({uiVersion:version},pending,pin)
const sha='b'.repeat(40)

test('derive the stable tag and archive from the UI version only',()=>{
 assert.equal(ui.tag,'v2.10.0')
 assert.equal(ui.file,'tubatek-ui-2.10.0.tgz')
 for(const bad of ['02.0.0','2.0','2.0.0-rc.1','2.0.0+x','2.0.0\n','v2.0.0',null]){
  assert.throws(()=>validateVersion(bad))
 }
 assert.throws(()=>candidate({version},pending,pin))
 assert.throws(()=>candidate({uiVersion:version},pending,pin.replace(version,'2.9.0')))
 assert.throws(()=>candidate({uiVersion:version},{base:'2.9.0'},pin))
})

test('allow ordinary PRs but require a clean one-step release bump for changed bytes',()=>{
 for(const next of ['2.9.4',version,'3.0.0'])checkBump('2.9.3',next)
 for(const bad of ['2.9.2','2.9.3','2.9.5','2.10.1','3.1.0'])assert.throws(()=>checkBump('2.9.3',bad))
 compareBase(ui,ui,false)
 assert.throws(()=>compareBase(ui,ui,true))
 const base={version:'2.9.3',digest:'c'.repeat(64)}
 compareBase(base,ui,true)
 assert.throws(()=>compareBase(ui,{...ui,digest:base.digest},false))
 assert.throws(()=>compareBase(base,{...ui,modules:{'index.js':digest}},true))
})

test('blank dispatch verifies only and partial or mismatched approval fails',()=>{
 const approval={TAG:ui.tag,APPROVED:digest,REVISION:sha,GITHUB_SHA:sha}
 assert.equal(checkApproval(ui,{}),false)
 assert.equal(checkApproval(ui,approval),true)
 for(const key of Object.keys(approval)){
  for(const value of ['', 'c'.repeat(40)])assert.throws(()=>checkApproval(ui,{...approval,[key]:value}))
 }
})

test('only a merged PR at the green main push tip qualifies',()=>{
 const run={event:'push',head_branch:'main',head_sha:sha,conclusion:'success'}
 const pulls=[{base:{ref:'main'},merged_at:'today',merge_commit_sha:sha}]
 checkMain(sha,sha,[run],pulls)
 for(const patch of [{event:'pull_request'},{head_branch:'dev'},{head_sha:'old'},{conclusion:'failure'},{conclusion:null}]){
  assert.throws(()=>checkMain(sha,sha,[{...run,...patch}],pulls))
 }
 assert.throws(()=>checkMain(sha,'new',[run],pulls))
 assert.throws(()=>checkMain(sha,sha,[run],[]))
})

test('skip an existing version and reject downgrades and incomplete responses',()=>{
 const metadata={name:'@tubatek/ui',versions:{'2.9.3':{},'3.0.0-beta.1':{}}}
 assert.equal(checkRegistry(version,metadata),true)
 assert.equal(checkRegistry('2.9.3',metadata),false)
 assert.throws(()=>checkRegistry('2.9.2',metadata))
 assert.throws(()=>checkRegistry(version,{}))
 assert.throws(()=>checkRegistry(version,{...metadata,versions:{}}))
})
