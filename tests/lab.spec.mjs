import {test,expect} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import {readFileSync} from 'node:fs'
const {uiVersion}=JSON.parse(readFileSync(new URL('../package.json',import.meta.url),'utf8'))
test.setTimeout(240000)
const routes=['overview','start','brand','color','type','space','radius','tokens','play','portal','integration','access','analytics','quantities','business','shell','grid','calendar','forms','core','theme','icons','layout','roadmap']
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
test('Escape returns focus to the mobile navigation toggle at 320px',async({page:p,browserName})=>{
 await p.setViewportSize({width:320,height:740})
 await p.goto('/')
 const toggle=p.getByRole('button',{name:'Toggle navigation'})
 const drawer=p.getByRole('dialog',{name:'Toggle navigation'})
 const close=drawer.getByRole('button',{name:'Close'})
 await toggle.press('Enter')
 await expect(toggle).toHaveAttribute('aria-expanded','true')
 await expect(close).toBeFocused()
 // WebKit's default Tab behavior can skip links.
 if(browserName!=='webkit'){
  await p.keyboard.press('Tab')
  await expect(drawer.getByRole('link',{name:'Overview'})).toBeFocused()
  await p.keyboard.press('Shift+Tab')
  await expect(close).toBeFocused()
 }
 await p.keyboard.press('Escape')
 await expect(drawer).toBeHidden()
 await expect(toggle).toHaveAttribute('aria-expanded','false')
 await expect(toggle).toBeFocused()
})
test('drawer keeps keyboard focus while resizing and restores visible focus on Escape',async({page:p})=>{
 const narrow={width:320,height:740}
 const wide={width:1024,height:740}
 await p.setViewportSize(narrow)
 await p.goto('/#overview')
 const toggle=p.locator('button.mobile')
 const drawer=p.getByRole('dialog',{name:'Toggle navigation'})
 const overview=drawer.getByRole('link',{name:'Overview'})
 const nav=p.getByRole('navigation',{name:'Design Lab navigation'})
 for(const returnToNarrow of [false,true]){
  await p.setViewportSize(narrow)
  await expect(toggle).toBeVisible()
  await toggle.press('Enter')
  await expect(drawer.getByRole('button',{name:'Close'})).toBeFocused()
  await overview.focus()
  await expect(overview).toBeFocused()
  await p.setViewportSize(wide)
  await expect(toggle).toBeHidden()
  await expect(overview).toBeFocused()
  if(returnToNarrow){
   await p.setViewportSize(narrow)
   await expect(toggle).toBeVisible()
   await expect(overview).toBeFocused()
  }
  await p.keyboard.press('Escape')
  await expect(drawer).toBeHidden()
  await expect(toggle).toHaveAttribute('aria-expanded','false')
  await expect(nav).toBeVisible({visible:!returnToNarrow})
  await expect(returnToNarrow?toggle:p.getByRole('main')).toBeFocused()
  await expect(p).toHaveURL(/#overview$/)
 }
})
test('Ctrl+K from the drawer restores visible search focus after resize and Escape',async({page:p})=>{
 const narrow={width:320,height:740}
 await p.setViewportSize(narrow)
 await p.goto('/#overview')
 const toggle=p.locator('button.mobile')
 const drawer=p.getByRole('dialog',{name:'Toggle navigation'})
 const input=p.getByRole('dialog',{name:'Search'}).getByRole('textbox')
 const search=p.getByRole('button',{name:'Search the lab… Ctrl K'})
 for(const returnToNarrow of [false,true]){
  await p.setViewportSize(narrow)
  await expect(toggle).toBeVisible()
  await toggle.press('Enter')
  await expect(drawer.getByRole('button',{name:'Close'})).toBeFocused()
  await p.keyboard.press('Control+k')
  await expect(drawer).toBeHidden()
  await expect(toggle).toHaveAttribute('aria-expanded','false')
  await expect(input).toBeFocused()
  await p.setViewportSize({width:1024,height:740})
  await expect(toggle).toBeHidden()
  if(returnToNarrow){
   await p.setViewportSize(narrow)
   await expect(toggle).toBeVisible()
  }
  await expect(input).toBeFocused()
  await p.keyboard.press('Escape')
  await expect(p.locator('dialog[open]')).toHaveCount(0)
  await expect(search).toBeFocused()
  await expect(search).toBeInViewport()
  await expect(search).toHaveCSS('outline-style','solid')
  await expect(p).toHaveURL(/#overview$/)
  await p.keyboard.press('Enter')
  await expect(input).toBeFocused()
  await p.keyboard.press('Escape')
  await expect(search).toBeFocused()
 }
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

test('Vietnamese RTL drawer switches between both demos at 320px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 })
  await page.addInitScript(() => {
    localStorage.setItem('tt-dir', 'rtl')
    localStorage.setItem('tt-lang', 'vi')
  })
  await page.goto('/#calendar')
  for (const target of ['quantities', 'calendar']) {
    await page.locator('button.mobile').click()
    await page.locator('#mobiletarget a[href="#' + target + '"]').click()
    await expect(page.locator('#navtarget a[aria-current]')).toHaveAttribute('href', '#' + target)
    await page.locator('.' + target + '-demo summary').click()
    await expect(page.locator('main details [lang=en][dir=ltr]')).toContainText('Apache License')
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  }
})
