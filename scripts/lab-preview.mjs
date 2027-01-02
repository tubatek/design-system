import {chromium} from 'playwright'
import {preview} from 'vite'
import {readFileSync,readdirSync} from 'node:fs'
import assert from 'node:assert/strict'

const live=process.argv.includes('--live')
const capture=process.argv.includes('--capture')
const routes='overview start brand color type space radius tokens play portal integration access analytics quantities business shell grid calendar forms core theme icons layout roadmap'.split(' ')
const files=readdirSync('dist/lab',{recursive:true,withFileTypes:true}).filter(f=>!f.isDirectory())
const names=files.map(f=>(f.parentPath+'/'+f.name).replaceAll('\\','/').replace(/^dist\/lab\//,''))
for(const name of names){
  assert(/^((?:index|shell-example)\.html|(?:layers|mark)\.svg|tokens\/tokens\.(?:css|json)|assets\/[a-zA-Z0-9_-]+\.(?:js|css))$/.test(name),'Unexpected public asset '+name)
}
const shots=[
 ['lab','overview',1440,1050],['mobile','overview',390,844],
 ['access','access',1410,1020],['rtl','access',360,800],
 ['analytics','analytics',1450,1040],['analytics-mobile','analytics',390,844],
 ['business','business',1450,1040],['invoice','business?view=INV-003',1450,1040],
 ['wizard-mobile','business',360,828],['core','core',1440,1050],
 ['forms','forms',1440,1050],['grid','grid',1450,1040],
 ['icons','icons',1440,1050],['integration','integration',1360,870],
 ['portal','portal',1360,930],['shell','shell?view=invoices',1450,1040],
 ['shell-mobile','shell?view=invoices',390,844]
]
const server=live?null:await preview({preview:{port:4196,host:'127.0.0.1',strictPort:true}})
const base=live?'https://tubatek-design-system.pages.dev/':'http://127.0.0.1:4196/'
let browser
try{
  browser=await chromium.launch()
  const context=await browser.newContext({locale:'vi-VN'})
  for(const name of names){
    const response=await context.request.get(base+(name==='index.html'?'':name))
    assert.equal(response.status(),200,name)
    assert.ok((await response.body()).equals(readFileSync('dist/lab/'+name)),'Different asset '+name)
  }
  const errors=[]
  const page=await context.newPage()
  page.setDefaultTimeout(10000)
  page.on('pageerror',e=>errors.push(e.message))
  const open=async route=>{
    await page.goto(base+'#'+route)
    await page.waitForLoadState('networkidle')
    await page.locator('h1').first().waitFor()
    assert.equal(await page.locator('html').getAttribute('lang'),'en')
    if(route==='portal')await page.locator('.portal select').first().waitFor()
    if(route==='integration')await page.locator('.outlet strong').nth(2).waitFor()
    if(route!=='overview')assert.notEqual(await page.locator('h1').first().innerText(),'TubaTek Design Lab',route)
  }
  await page.goto(base)
  await page.getByText('Explore tokens',{exact:true}).first().waitFor()
  for(const route of routes)await open(route)
  console.log('English default,',routes.length,'routes and',names.length,'public files checked at',base)
  if(capture){
    for(const [name,route,width,height] of shots){
      await page.setViewportSize({width,height})
      await open(route)
      if(name==='rtl')await page.getByLabel(/Right-to-left layout/).check()
      if(name==='integration')await page.getByRole('button',{name:'Dark theme'}).nth(1).click()
      if(name==='wizard-mobile'){
        const click=name=>page.getByRole('button',{name,exact:true}).click()
        await click('New invoice')
        await page.getByLabel('Customer name').fill('Northwind Studio')
        await click('Next')
        for(const [field,value] of [['Description','Delivery'],['Quantity','3'],['Unit price','250000']])
          await page.getByLabel(field).fill(value)
        await page.locator('h1').first().click()
      }
      await page.evaluate(async()=>{await document.fonts.ready;window.scrollTo(0,0)})
      await page.screenshot({path:'docs/'+name+'.png',animations:'disabled',fullPage:name!=='mobile'})
      console.log(name,await page.locator('h1').first().innerText())
      if(name==='rtl')await page.getByLabel(/Right-to-left layout/).uncheck()
    }
  }
  assert.deepEqual(errors,[])
}finally{
  await browser?.close()
  await server?.close()
}
