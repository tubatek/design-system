import {preview} from 'vite'
import {chromium} from 'playwright'
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import assert from 'node:assert/strict'
const dir=mkdtempSync(join(tmpdir(),'tt-zoom-'))
// No site permissions. Load only in Playwright's disposable test profile.
writeFileSync(join(dir,'manifest.json'),JSON.stringify({name:'Lab zoom test',version:'1.0',manifest_version:3,background:{service_worker:'worker.js'}}))
writeFileSync(join(dir,'worker.js'),'chrome.runtime.onInstalled.addListener(()=>{})')
let context,server
try{
 context=await chromium.launchPersistentContext('',{channel:'chromium',headless:true,viewport:{width:1280,height:1024},
  args:['--disable-extensions-except='+dir,'--load-extension='+dir]})
 const worker=context.serviceWorkers()[0]||await context.waitForEvent('serviceworker',{timeout:10000})
 const p=context.pages()[0]
 server=await preview({preview:{host:'127.0.0.1',port:process.platform==='linux'?4291:4290}})
 await p.goto(server.resolvedUrls.local[0])
 await p.locator('h1').waitFor()
 const zoom=await worker.evaluate(async()=>{
  const [tab]=await chrome.tabs.query({active:true,lastFocusedWindow:true})
  await chrome.tabs.setZoom(tab.id,4)
  return chrome.tabs.getZoom(tab.id)
 })
 assert.ok(Math.abs(zoom-4)<1e-8)
 await p.waitForFunction(()=>window.innerWidth===320,null,{timeout:5000})
 const links=await p.locator('#navtarget nav a').evaluateAll(nodes=>nodes.map(n=>n.hash))
 assert.ok(links.length>=18)
 for(const route of links){
  await p.evaluate(hash=>location.hash=hash,route)
  await p.waitForFunction(hash=>document.querySelector('nav a[aria-current]')?.hash===hash,route)
  await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))))
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),320,route)
 }
 console.log('Chromium 400% / 1280 to 320 CSS px:',links.length,'routes')
}finally{
 await context?.close()
 await server?.close()
 rmSync(dir,{recursive:true,force:true})
}
