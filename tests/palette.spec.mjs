import {test,expect} from '@playwright/test'
import {createTheme,palettes} from '../packages/theme/index.ts'

test('all palettes preserve readable roles in both modes',async({page})=>{
 await page.goto('/')
 const root=page.locator('html')
 for(const mode of ['light','dark']){
  if(mode==='dark')await page.getByLabel('Switch theme').click()
  await page.getByRole('button',{name:'Color palette'}).click()
  const radios=page.getByRole('radio')
  await expect(radios).toHaveCount(8)
  let statuses
  for(const [id,title] of Object.entries(palettes)){
   await page.getByRole('radio',{name:title}).check()
   if(id==='custom')await page.locator('.picker input[type=color]').fill('#ffffff')
   await expect(root).toHaveAttribute('data-tt-palette',id)
   const roles=await root.evaluate(el=>{
    const style=getComputedStyle(el)
    return Object.fromEntries('action on-action accent on-accent link selected focus surface canvas secondary ink success warning danger'.split(' ').map(k=>[k,style.getPropertyValue('--tt-'+k).trim()]))
   })
   if(mode==='light')expect(roles.action).toBe({
    'ocean-gold':'#0066b3','forest-gold':'#006b4f','ocean-silver':'#0077a8',heritage:'#da251d',
    'midnight-ocean':'#071d33','midnight-forest':'#062b23',indigo:'#5b43e0',custom:'#ffffff'
   }[id])
   const state=[roles.success,roles.warning,roles.danger]
   statuses??=state
   expect(state).toEqual(statuses)
   const luminance=key=>roles[key].slice(1).match(/../g).map(x=>parseInt(x,16)/255)
    .map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4)
    .reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0)
   for(const [a,b] of [['action','on-action'],['accent','on-accent'],['link','selected'],['link','surface'],['ink','canvas'],['secondary','surface'],['focus','surface'],['focus','selected']]){
    const [lo,hi]=[luminance(a),luminance(b)].sort((x,y)=>x-y)
    expect((hi+.05)/(lo+.05),[mode,id,a,b].join(' ')).toBeGreaterThanOrEqual(a==='focus'?3:4.5)
   }
  }
  await page.keyboard.press('Escape')
 }
 await page.reload()
 await expect(root).toHaveAttribute('data-tt-palette','custom')
 await expect(root).toHaveCSS('--tt-action','#ffffff')
})

for(const mode of ['light','dark']){
 test(`forced colors keep palette selection and keyboard focus visible at 320px in ${mode} mode`,async({page,browserName})=>{
  test.skip(browserName!=='chromium','Forced colors coverage targets Chromium')
  await page.setViewportSize({width:320,height:620})
  await page.emulateMedia({forcedColors:'active'})
  await page.addInitScript(value=>localStorage.setItem('tt-mode',value),mode)
  await page.goto('/')
  expect(await page.evaluate(()=>matchMedia('(forced-colors: active)').matches)).toBe(true)
  const root=page.locator('html')
  await expect(root).toHaveAttribute('data-tt-theme',mode)
  const button=page.getByRole('button',{name:'Color palette'})
  await button.focus()
  await page.keyboard.press('Enter')
  const picker=page.getByRole('dialog',{name:'Color palette'})
  await expect(picker).toBeInViewport({ratio:1})
  await expect(picker.getByRole('button',{name:'Close'})).toBeFocused()
  await expect(picker.getByRole('radio')).toHaveCount(8)
  for(const [id,title] of Object.entries(palettes)){
   await page.keyboard.press(id==='ocean-gold'?'Tab':'ArrowDown')
   const radio=picker.getByRole('radio',{name:title})
   await expect(radio).toBeFocused()
   await expect(radio).toBeChecked()
   await expect(root).toHaveAttribute('data-tt-palette',id)
   await expect(radio).toBeInViewport({ratio:1})
   await expect(radio).toHaveCSS('outline-style','solid')
   await expect(radio).toHaveCSS('outline-width','3px')
   const selected=picker.locator('label:has(:checked) span')
   await expect(selected).toHaveText(title)
   await expect(selected).toBeInViewport({ratio:1})
   const weight=await selected.evaluate(el=>Number(getComputedStyle(el).fontWeight))
   const others=await picker.locator('label:has(input[type=radio]:not(:checked)) span').evaluateAll(labels=>
    labels.map(label=>Number(getComputedStyle(label).fontWeight)))
   expect(others).toHaveLength(7)
   expect(weight).toBeGreaterThan(Math.max(...others))
   expect(await picker.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true)
  }
  await page.keyboard.press('Escape')
  await expect(picker).toBeHidden()
  await expect(button).toBeFocused()
 })
}

test('mobile RTL keyboard selection survives reload and syncs nested apps',async({page})=>{
 await page.setViewportSize({width:320,height:620})
 await page.addInitScript(()=>{localStorage.setItem('tt-dir','rtl');localStorage.setItem('tt-mode','dark')})
 await page.goto('/#integration')
 const button=page.getByRole('button',{name:'Color palette'})
 await button.focus()
 await page.keyboard.press('Enter')
 const ocean=page.getByRole('radio',{name:'Ocean & Gold'})
 await ocean.focus()
 await page.keyboard.press('ArrowDown')
 await expect(page.getByRole('radio',{name:'Forest & Gold'})).toBeChecked()
 await page.keyboard.press('Escape')
 await expect(button).toBeFocused()
 await page.reload()
 const html=page.locator('html')
 await expect(html).toHaveAttribute('data-tt-palette','forest-gold')
 await expect(html).toHaveAttribute('dir','rtl')
 await expect(html).toHaveAttribute('data-tt-theme','dark')
 await expect(page.locator('[data-tt-contract][data-tt-palette=forest-gold]')).toHaveCount(3)
 expect(await html.evaluate(el=>el.scrollWidth)).toBeLessThanOrEqual(320)
})

test('a retired palette falls back on reload until a new choice is saved',async({page})=>{
 await page.goto('/#integration')
 const button=page.getByRole('button',{name:'Color palette'})
 await button.click()
 await page.getByRole('radio',{name:'Forest & Gold'}).check()
 await page.evaluate(()=>localStorage.setItem('tt-palette','retired'))
 await page.reload()
 const root=page.locator('html')
 await expect(root).toHaveAttribute('data-tt-palette','ocean-gold')
 await expect(root).toHaveCSS('--tt-action','#0066b3')
 await expect(page.locator('[data-tt-contract][data-tt-palette=ocean-gold]')).toHaveCount(3)
 await expect(button).toHaveAttribute('title','Ocean & Gold')
 await button.click()
 await expect(page.getByRole('radio',{name:'Ocean & Gold'})).toBeChecked()
 expect(await page.evaluate(()=>localStorage.getItem('tt-palette'))).toBe('retired')
 await page.getByRole('radio',{name:'Forest & Gold'}).check()
 await page.reload()
 await expect(root).toHaveAttribute('data-tt-palette','forest-gold')
})

test('malformed custom preferences fall back without clobbering',async({page})=>{
 await page.addInitScript(()=>{
  localStorage.setItem('tt-palette','custom')
  localStorage.setItem('tt-custom-action','invalid')
 })
 await page.goto('/')
 await expect(page.locator('html')).toHaveAttribute('data-tt-palette','ocean-gold')
 expect(await page.evaluate(()=>localStorage.getItem('tt-custom-action'))).toBe('invalid')
})

for(const denial of ['access','writes']){
 test(`palette stays selected in memory when storage denies ${denial}`,async({page})=>{
  const errors=[]
  page.on('pageerror',error=>errors.push(error.message))
  await page.addInitScript(kind=>{
   const deny=()=>{throw new DOMException('Storage unavailable','SecurityError')}
   if(kind==='access')Object.defineProperty(window,'localStorage',{get:deny})
   else Storage.prototype.setItem=deny
  },denial)
  await page.goto('/#integration')
  const button=page.getByRole('button',{name:'Color palette'})
  await button.click()
  const custom=page.getByRole('radio',{name:palettes.custom})
  await custom.check()
  const color=page.locator('.picker input[type=color]')
  await color.fill('#145678')
  await page.keyboard.press('Escape')
  await page.getByLabel('Switch theme').click()
  const root=page.locator('html')
  await expect(root).toHaveAttribute('data-tt-theme','dark')
  await expect(root).toHaveAttribute('data-tt-palette','custom')
  await expect(root).toHaveCSS('--tt-action','#145678')
  await expect(page.locator('[data-tt-contract][data-tt-palette=custom]')).toHaveCount(3)
  await button.click()
  await expect(custom).toBeChecked()
  await expect(color).toHaveValue('#145678')
  expect(errors).toEqual([])
 })
}

test('scope restores existing styles and rejects invalid palettes atomically',()=>{
 const values=new Map([['--tt-link','#004734'],['--tt-surface','#ffffff']])
 const el={dataset:{},removeAttribute(){},style:{
  getPropertyValue:key=>values.get(key),setProperty:(k,v)=>values.set(k,v),removeProperty:k=>values.delete(k)
 }}
 const scope=createTheme(el)
 const base={mode:'dark',density:'compact'}
 scope.apply({...base,palette:'heritage'})
 for(const palette of ['custom','missing','constructor',null,[]])expect(()=>scope.apply({...base,palette})).toThrow()
 expect(el.dataset.ttPalette).toBe('heritage')
 createTheme(el).reset()
 expect([...values]).toEqual([['--tt-link','#004734'],['--tt-surface','#ffffff']])
})
