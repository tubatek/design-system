import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
import {readFileSync as read,writeFileSync as write,mkdirSync,mkdtempSync,readdirSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {build,preview} from 'vite'
import {chromium} from 'playwright'

const json=file=>JSON.parse(read(file,'utf8'))
const hash=(file,alg='sha256')=>createHash(alg).update(read(file)).digest('hex')
const npm=(args,cwd='.')=>execFileSync(process.execPath,[process.env.npm_execpath,...args],{cwd,encoding:'utf8'})
const pkg=json('package.json')
const lock=json('package-lock.json')
const version='1.0.0-rc.1'
const old='packages/release/tubatek-ui-0.11.0.tgz'
const out='dist/rc'
mkdirSync(out,{recursive:true})
assert.equal(pkg.version,version)
assert.equal(pkg.private,true)
assert.equal(pkg.license,'Apache-2.0')
assert.equal(lock.version,version)
assert.equal(hash(old),'6a7b499c5f01dc10382b0087065c30243132a8855db892d0dac632d076294518')
const mfe='packages/vendor/tubatek-mfe-1.0.0.tgz'
assert.equal(hash(mfe),'ec1fe96b812d55b8b9c29e34bddde6cdd4b004871757cd521ea6f8357621a923')
const [pack]=JSON.parse(npm(['pack','./dist/ui','--ignore-scripts','--json','--pack-destination',out]))
assert.equal(pack.name,'@tubatek/ui')
assert.equal(pack.version,version)
const archive=out+'/'+pack.filename
const root=mkdtempSync('dist/drill-')
const baseline=root+'/baseline'
mkdirSync(baseline)
execFileSync('tar',['-xzf',resolve(old),'-C',baseline,'--strip-components=1'])
const contract=async dir=>{
 const {name,license,private:internal,exports:entries,peerDependencies,peerDependenciesMeta,scripts}=json(dir+'/package.json')
 assert.equal(internal,true)
 assert.equal(license,'UNLICENSED')
 assert.equal(scripts,undefined)
 const api={name,entries,peerDependencies,peerDependenciesMeta,types:{},runtime:{}}
 for(const file of readdirSync(dir).sort()){
  if(file.endsWith('.d.ts')){
   const text=read(dir+'/'+file,'utf8').replaceAll('\r\n','\n')
   api.types[file]=createHash('sha256').update(text).digest('hex')
  }
  if(file.endsWith('.js'))api.runtime[file]=Object.keys(await import(pathToFileURL(resolve(dir,file)).href)).sort()
 }
 return api
}
const api=await contract(baseline)
assert.deepEqual(await contract('dist/ui'),api,'Public API drift')
assert.deepEqual(pack.files.map(f=>f.path).sort(),readdirSync(baseline).sort(),'Unexpected package contents')
const save=(key,obj)=>write(out+'/'+key,JSON.stringify(obj,null,2)+'\n')
assert.deepEqual(api,json('docs/rc/api.json'),'Frozen API changed')
save('api.json',api)
const bom=JSON.parse(npm(['sbom','--package-lock-only','--sbom-format=cyclonedx']))
const packages=Object.entries(lock.packages).slice(1)
assert.equal(bom.components.length,packages.length)
for(const [path,dep] of packages){
 const name=path.split('node_modules/').at(-1)
 const entry=bom.components.find(c=>c['bom-ref']===name+'@'+dep.version)
 assert.ok(entry,path)
 assert.ok(['MIT','ISC','Apache-2.0','MPL-2.0','BSD-2-Clause','BSD-3-Clause'].includes(dep.license))
 assert.ok(entry.licenses.some(l=>l.license?.id===dep.license),name)
 const digest=Buffer.from(dep.integrity.split('-')[1],'base64').toString('hex')
 assert.equal(digest.length,128)
 assert.ok(entry.hashes.some(h=>h.alg==='SHA-512'&&h.content===digest))
 if(name==='@tubatek/mfe'){
  assert.equal(dep.resolved,'file:'+mfe)
  assert.equal(hash(mfe,'sha512'),digest)
  delete entry.externalReferences
 }else assert.equal(new URL(dep.resolved).origin,'https://registry.npmjs.org')
}
assert.ok(!JSON.stringify(bom).includes('file:'))
save('build.cdx.json',bom)
const ui={type:'library',name:'@tubatek/ui',version,'bom-ref':'@tubatek/ui@'+version,
 purl:'pkg:npm/%40tubatek/ui@'+version,hashes:[{alg:'SHA-256',content:hash(archive)}],
 properties:[{name:'tubatek:distribution',value:'private UNLICENSED'}]}
const peers=bom.components.filter(c=>Object.hasOwn(api.peerDependencies,c.name)).map(c=>({...c,scope:'optional'}))
assert.equal(peers.length,Object.keys(api.peerDependencies).length)
save('ui.cdx.json',{bomFormat:'CycloneDX',specVersion:'1.5',version:1,metadata:{component:ui},components:peers,
 dependencies:[{ref:ui['bom-ref'],dependsOn:peers.map(c=>c['bom-ref'])}]})
write(root+'/package.json',JSON.stringify({name:'tt-drill',private:true,type:'module'}))
write(root+'/index.html','<div id="app"></div><script type="module" src="./main.js"></script>')
write(root+'/main.js',`import {createApp,h,ref} from 'vue'
import {TtButton} from '@tubatek/ui'
import '@tubatek/ui/style.css'
const label=ref('Ready')
createApp({render:()=>h(TtButton,{onClick:()=>label.value='Done'},()=>label.value)}).mount('#app')`)
const browser=await chromium.launch()
try{
 for(const [file,expected] of [[archive,version],[old,'0.11.0']]){
  npm(['install','--offline','--no-audit','--no-fund','--ignore-scripts','--legacy-peer-deps',resolve(file)],root)
  const dir=root+'/node_modules/@tubatek/ui'
  assert.equal(json(dir+'/package.json').version,expected)
  if(file===archive)for(const entry of pack.files)assert.equal(hash(dir+'/'+entry.path),hash('dist/ui/'+entry.path))
  await build({root,configFile:false,logLevel:'error'})
  const server=await preview({root,configFile:false,preview:{host:'127.0.0.1',port:process.platform==='linux'?4323:4322}})
  try{
   const page=await browser.newPage()
   await page.goto(server.resolvedUrls.local[0])
   await page.getByRole('button',{name:'Ready'}).click({timeout:5000})
   await page.getByRole('button',{name:'Done'}).waitFor({timeout:5000})
   await page.close()
   console.log('Installed and clicked',expected)
  }finally{await server.close()}
 }
}finally{await browser.close()}
const files=[archive,old,mfe,'package-lock.json','packages/devkit/catalog.json',...['api.json','build.cdx.json','ui.cdx.json'].map(n=>out+'/'+n)]
write(out+'/SHA256SUMS',files.map(f=>hash(f)+'  '+f).join('\n')+'\n')
console.log('Private RC',hash(archive),packages.length,'dependencies')
