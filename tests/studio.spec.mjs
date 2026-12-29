import {test,expect} from '@playwright/test'
import {createTheme} from '../packages/theme/index.ts'

test('switch tenant ignores stale completion and rejects unsafe overrides',async()=>{
 const vars=new Map()
 const el={dataset:{},removeAttribute(k){delete this.dataset[k==='data-tt-theme'?'ttTheme':'ttDensity']},
  style:{setProperty:(k,v)=>vars.set(k,v),removeProperty:k=>vars.delete(k)}}
 const scope=createTheme(el)
 const theme={mode:'dark',density:'compact',colors:{action:'#ffffff'}}
 scope.apply(theme)
 for(const colors of [{action:'url(x)'},{ink:'#ffff00'},{action:'#123456',extra:'a'},null]){
  expect(()=>scope.apply({...theme,colors})).toThrow()
 }
 expect(vars.get('--tt-on-action')).toBe('#000000')
 let finish,signal
 const old=scope.switchTenant('A',(_,s)=>{signal=s;return new Promise(resolve=>finish=resolve)})
 expect(vars.size).toBe(0)
 expect(el.dataset).toEqual({})
 const current=createTheme(el)
 await current.switchTenant('B',async()=>({...theme,colors:{action:'#000000'}}))
 expect(signal.aborted).toBe(true)
 finish(theme)
 expect(await old).toBe(false)
 expect(vars.get('--tt-on-action')).toBe('#ffffff')
 await expect(scope.switchTenant('C',async()=>{throw Error('offline')})).rejects.toThrow('offline')
 expect(vars.size).toBe(0)
})
test('nested theme isolation and reset',async({page:p})=>{
 await p.goto('/#theme')
 const sibling=p.locator('.sibling .accent'),child=p.locator('.sampleScope .sampleScope .accent')
 const bg=el=>el.evaluate(n=>getComputedStyle(n).backgroundColor)
 const initial=await bg(sibling)
 await expect(child).toHaveCSS('background-color','rgb(8, 119, 108)')
 await p.getByText('Toggle nested theme').click()
 await expect(child).toHaveCSS('background-color','rgb(251, 191, 36)')
 await p.getByLabel('Dark').check()
 expect(await bg(sibling)).toBe(initial)
 await p.getByText('Toggle nested theme').click()
 await expect(child).toHaveCSS('background-color','rgb(8, 119, 108)')
 await p.getByText('Inherit',{exact:true}).click()
 expect(await bg(child)).toBe(initial)
})
test('responsive columns and density preserve focus',async({page:p})=>{
 await p.goto('/#layout')
 for(const [width,count] of [[360,4],[768,8],[1440,12]]){
  await p.setViewportSize({width,height:850})
  expect(await p.locator('.tt-grid').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length)).toBe(count)
  expect(await p.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
 }
 const box=p.getByLabel('Compact')
 await box.focus()
 await p.keyboard.press('Space')
 await expect(box).toBeFocused()
 await expect(p.locator('.rowSample')).toHaveCSS('min-height','32px')
 await p.keyboard.press('Space')
 await expect(p.locator('.rowSample')).toHaveCSS('min-height','44px')
})
test('twenty named symbols and decorative checks',async({page:p})=>{
 await p.goto('/#icons')
 await expect(p.locator('.catalog').getByRole('img',{name:/\w/})).toHaveCount(20)
 await p.goto('/#theme')
 await expect(p.locator('.accent svg[aria-hidden=true]')).toHaveCount(2)
})
