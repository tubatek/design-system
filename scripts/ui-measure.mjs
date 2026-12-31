import {chromium} from 'playwright'
import {readFileSync as read} from 'node:fs'
import {createHash} from 'node:crypto'
import {gzipSync,brotliCompressSync,gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'

const pkg=JSON.parse(read('package.json'))
const version=pkg.uiVersion
const pageHtml=`<!doctype html><link rel="stylesheet" href="/style.css">
<script type="importmap">{"imports":{"vue":"/vue.js"}}</script>
<div id="app"></div><script type="module">
import {createApp,h,nextTick} from 'vue'
import {TtDataGrid} from '/index.js'
const rows=Array.from({length:1000},(_,i)=>({id:String(i),name:'Invoice '+i,amount:i}))
const columns=[{key:'name',label:'Name'},{key:'amount',label:'Amount',numeric:true}]
const layout=async id=>{
  await nextTick()
  const first=document.querySelector('[data-id]')
  if(first?.dataset.id!==id||!first.offsetHeight)throw Error('Unexpected first visible invoice')
}
const t=performance.now()
const app=createApp(()=>h(TtDataGrid,{rows,columns,label:'Invoices'}))
app.mount('#app')
await layout('0')
const ready=performance.now()
window.run=async()=>{
  const input=document.querySelector('input[type=search]')
  const samples=[]
  for(let i=0;i<22;i++){
    const start=performance.now()
    input.value=i%2?'':'Invoice 999'
    input.dispatchEvent(new Event('input',{bubbles:true}))
    await layout(i%2?'0':'999')
    if(i>=2)samples.push(performance.now()-start)
  }
  app.unmount()
  return {cold:ready,mount:ready-t,samples}
}
</script>`

const p95=values=>+values.sort((a,b)=>a-b)[Math.ceil(values.length*.95)-1].toFixed(2)
function sizes(data){return [data.length,gzipSync(data).length,brotliCompressSync(data).length]}
export async function measure(){
  const archive=read('dist/release/tubatek-ui-'+version+'.tgz')
  const digest=createHash('sha256').update(archive).digest('hex')
  assert.equal(digest,read('.github/npm-release.sha256','utf8').split(' ')[0])
  const files=new Map([['/',[pageHtml,'text/html']],['/vue.js',[read('node_modules/vue/dist/vue.runtime.esm-browser.prod.js'),'text/javascript']],
    ['/index.js',[read('cdn/index.js'),'text/javascript']],['/style.css',[read('cdn/style.css'),'text/css']]])
  const browser=await chromium.launch()
  const cold=[],mount=[],filter=[]
  let coverage
  try{
    const page=await browser.newPage({viewport:{width:1280,height:800}})
    page.setDefaultTimeout(8000)
    page.on('pageerror',e=>console.error(e.message))
    await page.route('**/*',route=>{
      const file=files.get(new URL(route.request().url()).pathname)
      return file?route.fulfill({body:file[0],contentType:file[1]}):route.abort()
    })
    for(let i=0;i<=20;i++){
      if(i===20)await page.coverage.startJSCoverage()
      await page.goto('http://localhost/')
      await page.waitForFunction(()=>typeof window.run==='function')
      const result=await page.evaluate(()=>window.run())
      if(i<20){
        cold.push(result.cold)
        mount.push(result.mount)
        filter.push(...result.samples)
      }
    }
    const script=(await page.coverage.stopJSCoverage()).find(s=>s.url==='http://localhost/index.js')
    const hits=new Uint8Array(script.source.length)
    const ranges=script.functions.flatMap(f=>f.ranges)
    ranges.sort((a,b)=>(b.endOffset-b.startOffset)-(a.endOffset-a.startOffset))
    for(const r of ranges)hits.fill(Number(r.count>0),r.startOffset,r.endOffset)
    coverage=+(100*hits.reduce((a,b)=>a+b,0)/hits.length).toFixed(2)
    const [js,jsGzip,jsBr]=sizes(files.get('/index.js')[0])
    const [css,cssGzip,cssBr]=sizes(files.get('/style.css')[0])
    const tar=gunzipSync(archive)
    return {version,digest,js,jsGzip,jsBr,css,cssGzip,cssBr,tar:tar.length,tgz:archive.length,tarBr:brotliCompressSync(tar).length,
      cold:p95(cold),mount:p95(mount),filter:p95(filter),coverage,host:process.platform+'-'+process.arch,
      node:process.version,chromium:browser.version(),vue:pkg.devDependencies.vue}
  }finally{await browser.close()}
}
