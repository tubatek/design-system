// Optional supplementary checks on an existing build. No changes to the user's browser profile.
import {preview} from 'vite'
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
const dir='apps/lab'
const catalog=JSON.parse(readFileSync('docs/roadmap.json','utf8'))
for(const row of catalog)for(const key of ['vi','en','goal','summary'])assert.ok(row[key]?.trim(),row.id+' '+key)
let pairs=0
for(const file of readdirSync(dir).filter(name=>name.endsWith('.vue'))){
 const source=readFileSync(dir+'/'+file,'utf8')
 for(const match of source.matchAll(/\bl\(\s*'([^']*)'\s*,\s*'([^']*)'\s*\)/g)){
  assert.ok(match[1].trim()&&match[2].trim(),file+' '+match[0])
  pairs++
 }
}
assert.ok(pairs>100)
console.log(pairs,'literal translation pairs and',catalog.length,'roadmap entries')
const server=await preview({preview:{port:process.platform==='linux'?4293:4292,host:'127.0.0.1'}})
let browser
try{
 browser=await chromium.launch()
 const p=await browser.newPage({viewport:{width:1280,height:900}})
 await p.goto(server.resolvedUrls.local[0])
 await p.locator('h1').waitFor()
 const routes=await p.locator('#navtarget nav a').evaluateAll(nodes=>nodes.map(n=>n.hash))
 assert.equal(routes.length,24)
 for(const css of ['html{font-size:200%!important}', '*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}']){
  const style=await p.addStyleTag({content:css})
  for(const route of routes){
   await p.evaluate(hash=>location.hash=hash,route)
   await p.waitForFunction(hash=>document.querySelector('#navtarget nav a[aria-current]')?.hash===hash,route)
   await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))))
   const result=await p.evaluate(()=>({
    overflow:document.documentElement.scrollWidth>innerWidth,
    clipped:[...document.querySelectorAll('main button,main a,main label,main h1,main h2,main select')].filter(el=>{
      const s=getComputedStyle(el)
      const cuts=v=>['hidden','clip'].includes(v)
      return el.clientWidth>0&&((cuts(s.overflowX)&&el.scrollWidth>el.clientWidth+1)||(cuts(s.overflowY)&&el.scrollHeight>el.clientHeight+1))
    }).map(el=>el.tagName+'.'+el.className)
   }))
   assert.deepEqual(result,{overflow:false,clipped:[]},route+' '+JSON.stringify(result))
  }
  console.log(css.slice(0,18),routes.length,'routes')
  await style.evaluate(el=>el.remove())
 }
}finally{
 await browser?.close()
 await server.close()
}
