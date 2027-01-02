import {validateVersion} from './ui-release.mjs'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {readFileSync as read,writeFileSync as write,readdirSync,mkdirSync} from 'node:fs'
import {setTimeout as sleep} from 'node:timers/promises'
import {chromium} from 'playwright'

const prepare=process.argv.includes('--prepare')
const remote=process.argv.includes('--remote')
assert.ok(!(prepare&&remote))
const version=JSON.parse(read('package.json')).uiVersion
validateVersion(version)
const file='tubatek-ui-'+version+'.tgz'
const archive='dist/release/'+file
const hash=bytes=>createHash('sha256').update(bytes).digest('hex')
assert.equal(hash(read(archive))+'  '+file+'\n',read('.github/npm-release.sha256','utf8'))
const api=JSON.parse(read('docs/rc/api.json'))
const files=[...Object.keys(api.runtime),'theme.js','style.css','LICENSE','NOTICE','THIRD_PARTY.md']
const bytes=new Map(files.map(name=>[name,execFileSync('tar',['-xOf',archive,'package/'+name])]))
bytes.set('SHA256SUMS',Buffer.from(files.map(name=>hash(bytes.get(name))+'  '+name).join('\n')+'\n'))
if(prepare)mkdirSync('cdn',{recursive:true})
for(const [name,data] of bytes){
 if(prepare)write('cdn/'+name,data)
 assert.deepEqual(read('cdn/'+name),data,'CDN differs from npm: '+name)
}
assert.deepEqual(readdirSync('cdn').sort(),[...bytes.keys()].sort())
const base='https://cdn.jsdelivr.net/gh/tubatek/design-system@v'+version+'/cdn/'
if(remote){
 await Promise.all([...bytes].map(async([name,expected])=>{
  for(let n=1;n<=15;n++){
   try{
    const res=await fetch(base+name,{signal:AbortSignal.timeout(12000)})
    assert.equal(res.status,200,name)
    assert.equal(hash(Buffer.from(await res.arrayBuffer())),hash(expected),name)
    if(name.endsWith('.js'))assert.match(res.headers.get('content-type'),/javascript/)
    if(name.endsWith('.css'))assert.match(res.headers.get('content-type'),/text\/css/)
    return
   }catch(error){
    if(n===15)throw error
    await sleep(10000)
   }
  }
 }))
}
const browser=await chromium.launch()
try{
 const page=await browser.newPage()
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.route('**/*',route=>{
  const url=route.request().url()
  const headers={'Access-Control-Allow-Origin':'*'}
  if(url==='https://demo.invalid/')return route.fulfill({contentType:'text/html',body:
   '<link rel="stylesheet" href="'+base+'style.css"><main></main>'+
   '<script type="importmap">'+JSON.stringify({imports:{vue:'https://demo.invalid/vue.js'}})+'</script>'+
   '<script type="module">import {createApp,h,ref} from "vue"; import {TtButton} from "'+base+'index.js";'+
   'const count=ref(0);createApp({render:()=>h(TtButton,{onClick:()=>count.value++},()=>"Count "+count.value)}).mount("main")</script>'})
  if(url==='https://demo.invalid/vue.js')return route.fulfill({path:'node_modules/vue/dist/vue.esm-browser.prod.js',contentType:'text/javascript'})
  if(!url.startsWith(base))return route.abort()
  if(remote)return route.continue()
  const name=url.slice(base.length)
  if(!bytes.has(name))return route.abort()
  return route.fulfill({headers,body:bytes.get(name),contentType:name.endsWith('.css')?'text/css':'text/javascript'})
 })
 await page.goto('https://demo.invalid/')
 await page.getByRole('button',{name:'Count 0'}).click({timeout:10000})
 const button=page.getByRole('button',{name:'Count 1'})
 assert.equal(await button.evaluate(b=>getComputedStyle(b).minHeight),'44px')
 assert.deepEqual(errors,[])
 console.log(remote?'Live jsDelivr':'Local CDN simulation','matches npm. CSS and click passed.')
}finally{await browser.close()}
