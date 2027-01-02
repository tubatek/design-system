import {test,expect} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import {readFileSync} from 'node:fs'
const {uiVersion}=JSON.parse(readFileSync(new URL('../package.json',import.meta.url),'utf8'))
test.setTimeout(240000)
const routes=['overview','start','brand','color','type','space','radius','tokens','play','portal','integration','access','analytics','business','shell','grid','forms','core','theme','icons','layout','roadmap']
test('navigation and preferences',async({page:p})=>{
 await p.goto('/')
 await expect(p.locator('.rail .version')).toHaveText('v'+uiVersion)
 await p.getByText('Explore tokens').click()
 await expect(p.locator('.pagehead .eyebrow')).toHaveText('TubaTek')
 await expect(p.locator('.token')).toHaveCount(112)
 await p.goBack()
 await expect(p.locator('h1')).toContainText('Design Lab')
 await p.getByLabel('Switch theme').click()
 await p.getByLabel('Tiếng Việt').click()
 await p.reload()
 await expect(p.locator('html')).toHaveAttribute('lang','vi')
 await expect(p.locator('html')).toHaveAttribute('data-tt-theme','dark')
})
test('search, copy and download',async({page:p})=>{
 await p.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async s=>window.copied=s}}))
 await p.goto('/')
 await expect(p.locator('h1')).toBeVisible()
 await p.keyboard.press('Control+k')
 await p.locator('.finder input').fill('indigo-600')
 await p.keyboard.press('Enter')
 await expect(p.locator('.token')).toHaveCount(1)
 await p.locator('.token').click()
 await expect.poll(()=>p.evaluate(()=>window.copied)).toBe('var(--tt-color-indigo-600)')
 for(const ext of ['json','css']){
  const r=await p.request.get('/tokens/tokens.'+ext)
  expect(await r.text()).toContain('indigo')
 }
})
test('invoice sandbox',async({page:p})=>{
 await p.goto('/#play')
 const click=name=>p.getByRole('button',{name,exact:true}).click()
 await click('Inputs')
 await p.getByPlaceholder('Customer name').fill('Việt Nam')
 await click('Invoice')
 await expect(p.locator('.invoice')).toContainText('Việt Nam')
 await click('Mark paid')
 await expect(p.locator('.badge')).toHaveText('Paid')
 await p.getByLabel('Disabled').check()
 await expect(p.locator('.invoice button')).toBeDisabled()
 await click('View CSS')
 await expect(p.locator('pre')).toContainText('tabular-nums')
 await p.reload()
 await click('Invoice')
 await expect(p.locator('.invoice')).toContainText('Demo customer')
})
test('mobile routes stay local',async({page:p,baseURL})=>{
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('request',r=>{if(/^https?:/.test(r.url())&&new URL(r.url()).origin!==baseURL)errors.push(r.url())})
 await p.setViewportSize({width:320,height:740})
 await p.goto('/')
 await p.locator('button.mobile').click()
 await expect(p.locator('.drawer nav')).toBeVisible()
 await expect(p.locator('.drawer .version')).toHaveText('v'+uiVersion)
 await p.keyboard.press('Escape')
 for(const route of routes){
  await p.goto('/#'+route)
  await p.waitForTimeout(100)
  expect.soft(await p.evaluate(()=>document.documentElement.scrollWidth),route).toBeLessThanOrEqual(320)
 }
 expect(errors).toEqual([])
})
test('accessible navigation and Chromium axe audit',async({page:p,browserName})=>{
 if(browserName!=='chromium'){
  await p.goto('/#roadmap')
  await expect(p.locator('.milestone')).toHaveCount(12)
  await expect(p.locator('nav a[aria-current=page]')).toHaveText(/Roadmap/)
  return
 }
 await p.goto('/')
 for(const mode of ['light','dark']){
  if(mode==='dark')await p.getByLabel('Switch theme').click()
  for(const route of routes){
   await p.goto('/#'+route)
   await p.waitForTimeout(180)
   const {violations}=await new AxeBuilder({page:p}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze()
   expect.soft(violations.map(v=>[v.id,v.nodes[0].target,v.nodes[0].failureSummary]),mode+route).toEqual([])
  }
 }
})
