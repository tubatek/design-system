import {validateVersion} from './ui-release.mjs'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
import {copyFileSync,existsSync,mkdirSync,mkdtempSync,readFileSync,readdirSync,writeFileSync} from 'node:fs'
import {resolve} from 'node:path'

const read=file=>readFileSync(file,'utf8')
const json=file=>JSON.parse(read(file))
const hash=(file,alg='sha256',encoding='hex')=>createHash(alg).update(readFileSync(file)).digest(encoding)
const npm=(cwd,...args)=>JSON.parse(execFileSync(process.execPath,[process.env.npm_execpath,...args,'--ignore-scripts','--json'],{cwd,encoding:'utf8'}))
export function verifyPrivate(pkg,files,api){
 assert.equal(pkg.name,'@tubatek/ui')
 assert.equal(pkg.private,true)
 assert.equal(pkg.license,'UNLICENSED')
 assert.deepEqual(pkg.exports,api.entries)
 assert.deepEqual(pkg.peerDependencies,api.peerDependencies)
 assert.deepEqual(pkg.peerDependenciesMeta,api.peerDependenciesMeta)
 assert.deepEqual(Object.keys(pkg).sort(),['name','version','private','license','type','peerDependencies','peerDependenciesMeta','sideEffects','exports'].sort())
 const allowed=['package.json','style.css',...Object.keys(api.types),...Object.keys(api.runtime)].sort()
 assert.deepEqual([...files].sort(),allowed)
 return allowed
}

export function frozen(){
 const entries=read('docs/rc/SHA256SUMS').trim().split(/\r?\n/)
 assert.equal(entries.length,8)
 for(const line of entries){
  const [digest,file]=line.split('  ')
  // The historical catalog stays pinned alongside the archived packages.
  const snapshot=file==='packages/devkit/catalog.json'?'packages/release/catalog.json':file
  assert.equal(hash(snapshot),digest,file)
 }
}

export function preview(){
 frozen()
 const api=json('docs/rc/api.json')
 const pkg=json('dist/ui/package.json')
 assert.equal(pkg.version,'1.0.0-rc.1')
 const files=verifyPrivate(pkg,readdirSync('dist/ui'),api)
 const dir=mkdtempSync('dist/ui-package-')
 const out=resolve(dir)
 const version=json('package.json').uiVersion
 // The Lab can move ahead of the published runtime. Check both sets of bytes.
 const pending=json('.github/ui-unreleased.json')
 assert.equal(pending.base,version)
 for(const file of Object.keys(pending.modules))assert.ok(Object.hasOwn(api.runtime,file))
 for(const name of files){
  const text=read('dist/ui/'+name).replaceAll('\r\n','\n')
  // Vite leaves padding after commas at chunk boundaries.
  const source=name.endsWith('.js')?text.replace(/, +\n/g,',\n'):text
  if(Object.hasOwn(pending.modules,name)){
   assert.equal(createHash('sha256').update(source).digest('hex'),pending.modules[name],'Unreviewed source build: '+name)
   assert.ok(!process.argv.includes('--prepare'),'Bump the UI release and retire pending module pins before preparing new bytes')
   // Reproduce the old archive only. Its independent SHA-256 is verified below.
   copyFileSync('cdn/'+name,dir+'/'+name)
  }else writeFileSync(dir+'/'+name,source)
 }
 for(const file of ['LICENSE','NOTICE','THIRD_PARTY.md','README.md']){
  const source=file==='README.md'?'packages/ui/'+file:file
  writeFileSync(dir+'/'+file,read(source).replaceAll('\r\n','\n'))
  files.push(file)
 }
 // Build the optional, framework-independent entry outside the frozen RC.
 execFileSync(process.execPath,['node_modules/typescript/bin/tsc','packages/theme/index.ts',
  '--strict','--skipLibCheck','--target','ES2022','--module','ESNext','--moduleResolution','bundler',
  '--outDir',dir+'/theme','--declaration','--removeComments'],{stdio:'inherit'})
 for(const ext of ['js','d.ts']){
  const name='theme.'+ext
  writeFileSync(dir+'/'+name,read(dir+'/theme/index.'+ext).replaceAll('\r\n','\n'))
  files.push(name)
 }
 pkg.exports['./theme']={types:'./theme.d.ts',import:'./theme.js'}
 files.sort()
 const {private:internal,...base}=pkg
 validateVersion(version)
 const metadata={...base,version,license:'Apache-2.0',description:'TubaTek UI components, tokens and framework adapters',
  repository:{type:'git',url:'git+https://github.com/tubatek/design-system.git'},
  homepage:'https://github.com/tubatek/design-system#readme',
  bugs:{url:'https://github.com/tubatek/design-system/issues'},
  files:files.filter(f=>f!=='package.json')}
 writeFileSync(dir+'/package.json',JSON.stringify(metadata,null,2)+'\n')
 const run=(...flags)=>npm('.', 'pack','./'+dir,'--pack-destination',out,...flags)[0]
 const dry=run('--dry-run'),pack=run()
 assert.deepEqual(pack.files,dry.files)
 assert.deepEqual(pack.files.map(f=>f.path).sort(),files)
 const archive=dir+'/'+pack.filename
 assert.equal(pack.integrity,'sha512-'+hash(archive,'sha512','base64'))
 assert.equal(run().integrity,pack.integrity,'Repack changed the archive')
 const digest=hash(archive)
 const pin=digest+'  '+pack.filename+'\n'
 if(process.argv.includes('--prepare'))writeFileSync('.github/npm-release.sha256',pin)
 assert.equal(read('.github/npm-release.sha256'),pin,'Unexpected package checksum')
 const bom=json('dist/rc/ui.cdx.json')
 const ui=bom.metadata.component
 assert.equal(ui.hashes[0].content,hash('dist/rc/tubatek-ui-1.0.0-rc.1.tgz'))
 ui.version=metadata.version
 ui.licenses=[{license:{id:metadata.license}}]
 delete ui.properties
 ui['bom-ref']=ui.name+'@'+ui.version
 ui.purl='pkg:npm/%40tubatek/ui@'+ui.version
 ui.hashes=[{alg:'SHA-256',content:digest}]
 bom.dependencies[0].ref=ui['bom-ref']
 writeFileSync(dir+'/ui.cdx.json',JSON.stringify(bom,null,2)+'\n')
 copyFileSync('dist/rc/build.cdx.json',dir+'/build.cdx.json')
 writeFileSync(dir+'/SHA256SUMS',[pack.filename,'ui.cdx.json','build.cdx.json'].map(f=>hash(dir+'/'+f)+'  '+f).join('\n')+'\n')
 const assets='dist/release'
 mkdirSync(assets,{recursive:true})
 for(const file of [pack.filename,'ui.cdx.json','build.cdx.json','SHA256SUMS'])copyFileSync(dir+'/'+file,assets+'/'+file)
 console.log('Release preview',archive,digest,files.length,'files')
 return {archive:resolve(archive),files,dir}
}

export function installPreview(root){
 const {archive,files,dir}=preview()
 writeFileSync(root+'/package.json','{"name":"preview-consumer","type":"module","private":true}')
 npm(root,'install','--no-audit','--no-fund','--offline','--legacy-peer-deps',archive)
 const installed=root+'/node_modules/@tubatek/ui'
 for(const file of files)assert.equal(hash(installed+'/'+file),hash(dir+'/'+file),file)
 const mfe='@tubatek/mfe@1.1.2'
 const [entry]=npm(root,'pack',mfe,'--registry=https://registry.npmjs.org/')
 const tgz=resolve(root,entry.filename)
 assert.equal('sha512-'+hash(tgz,'sha512','base64'),'sha512-lUqjQ3rhG4plpl5KwtcKcZNHMOfGqt0x0jN69hmafBkK/Vncw5Ulgyk8uHxWuNyO3iv/Gh2tNmdtkvo9DzNkGg==')
 npm(root,'install','--offline','--no-audit','--no-fund','--legacy-peer-deps',tgz)
 assert.equal(json(root+'/node_modules/@tubatek/mfe/package.json').version,'1.1.2')
 assert.ok(existsSync(installed+'/index.js'))
 console.log('Verified local UI install with',mfe)
 for(const file of files)assert.equal(hash(installed+'/'+file),hash(dir+'/'+file),file)
 return {filename:archive}
}
