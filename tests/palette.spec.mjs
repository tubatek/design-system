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

test('storage denial and malformed preferences fall back without clobbering',async({page})=>{
 await page.addInitScript(()=>{
  localStorage.setItem('tt-palette','custom')
  localStorage.setItem('tt-custom-action','invalid')
 })
 await page.goto('/')
 await expect(page.locator('html')).toHaveAttribute('data-tt-palette','ocean-gold')
 expect(await page.evaluate(()=>localStorage.getItem('tt-custom-action'))).toBe('invalid')
 await page.addInitScript(()=>{
  Storage.prototype.getItem=Storage.prototype.setItem=()=>{throw Error('unavailable')}
 })
 await page.reload()
 await page.getByLabel('Switch theme').click()
 await expect(page.locator('html')).toHaveAttribute('data-tt-theme','dark')
})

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
