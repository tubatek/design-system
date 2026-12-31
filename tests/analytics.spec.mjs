import {test,expect} from '@playwright/test'
import {readFile,writeFile} from 'node:fs/promises'
import {chartGeometry,reportCsv,compareMetric} from '../packages/ui/analytics.ts'
test.setTimeout(90000)

test('chart handles null gaps, zero, negative numbers and comparisons',()=>{
 const values=[-8,0,null,6]
 const g=chartGeometry(values.map(v=>({value:v,previous:v,label:String(v)})))
 expect(g.path.match(/M/g)).toHaveLength(2)
 expect(g.points[0].barY).toBe(g.baseline)
 expect(g.points[1].height).toBe(0)
 expect(g.points[2].previousY).toBeNull()
 expect(g.points[3].barY).toBeLessThan(g.baseline)
 expect(chartGeometry([]).ticks.every(t=>Number.isFinite(t.y))).toBe(true)
 expect(compareMetric(0,20)).toBe(-100)
 expect(compareMetric(-5,-10)).toBe(50)
 expect(compareMetric(1,0)).toBeNull()
 expect(compareMetric(null,1)).toBeNull()
 expect(compareMetric(1,null)).toBeNull()
})
test('CSV handles quotes, separators, newlines and untrusted formula prefixes',()=>{
 for(const text of ['=1+1',' +SUM(A1)','-5','@A1','\t=2','\rX','\nX','\u200b＝5','＋test']){
  expect(reportCsv([[text]])).toBe('\uFEFF"'+ "'" +text+'"\r\n')
 }
 expect(reportCsv([['a,"b"\nc',null,-8,0]])).toBe('\uFEFF"a,""b""\nc","",-8,0\r\n')
 expect(()=>reportCsv([[NaN]])).toThrow()
})

test('chart settles after resize and remount without ResizeObserver errors',async({page:p})=>{
 const errors=[]
 p.on('pageerror',error=>errors.push(error.message))
 const plot=p.locator('.tt-plot')
 const settle=()=>p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
 await p.setViewportSize({width:1440,height:900})
 await p.goto('/#overview')
 for(const width of [1440,390,768,1440]){
  await p.goto('/#analytics')
  await expect(plot.locator('rect')).toHaveCount(12)
  await p.setViewportSize({width,height:900})
  await settle()
  await expect.poll(()=>plot.evaluate(el=>Math.abs(el.querySelector('svg').viewBox.baseVal.width-el.clientWidth))).toBeLessThanOrEqual(1)
  await p.goto('/#overview')
  await expect(plot).toHaveCount(0)
 }
 await settle()
 expect(errors).toEqual([])
})

test.describe('operating report',()=>{
 test.beforeEach(async({page:p})=>{
  await p.goto('/#analytics')
  await expect(p.locator('.tt-chart rect')).toHaveCount(12)
 })
 test('period and selected KPI reconcile with chart, accessible table and ledger',async({page:p})=>{
  await p.locator('.tt-chart summary').click()
  const year=p.getByLabel('Reporting year')
  for(const y of ['2026','2025','2024']){
   await year.selectOption(y)
   for(const k of ['Expenses','Profit','Revenue']){
    const card=p.locator('.tt-kpi').filter({hasText:k})
    await card.click()
    await expect(card).toHaveAttribute('aria-pressed','true')
    await expect(p.locator('.ledger caption')).toContainText(k+' · '+y)
    await expect(p.locator('.tt-chart figcaption')).toContainText(k)
    const values=await p.locator('.ledger tbody td').allTextContents()
    expect(values).toHaveLength(12)
    expect(await p.locator('.tt-chart tbody td:first-of-type').allTextContents()).toEqual(values)
    const sum=values.reduce((s,n)=>s+Number(n.replaceAll(',','')),0)
    const total=sum.toLocaleString('en-US')
    await expect(card.locator('strong')).toHaveText(total)
    await expect(p.locator('.ledger tfoot td')).toHaveText(total)
    await expect(p.locator('.tt-chart circle')).toHaveCount(y==='2024'?0:12)
    if(y==='2024'&&k==='Profit')expect(total).toBe('0')
    if(y==='2025'&&k==='Profit')await expect(card).toContainText('Zero baseline')
   }
  }
  await year.selectOption('2023')
  await expect(p.locator('.tt-kpi strong')).toHaveText(['No data','No data','No data'])
  await expect(p.locator('.ledger tbody')).toHaveText('No data')
  await expect(p.locator('.tt-chart rect')).toHaveCount(0)
  await expect(p.getByRole('button',{name:'CSV'})).toBeDisabled()
 })
 test('mobile chart shows all months without scrolling',async({page:p})=>{
  await p.setViewportSize({width:320,height:780})
  await expect.poll(()=>p.locator('.tt-plot').evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true)
  await expect(p.locator('.tt-chart rect')).toHaveCount(12)
  await expect(p.locator('.tt-chart text').last()).toHaveText('M12')
  await p.locator('.tt-chart summary').click()
  await expect(p.locator('.tt-chart tbody tr')).toHaveCount(12)
 })
 test('actual CSV download follows the filtered report',async({page:p})=>{
  await p.getByLabel('Reporting year').selectOption('2025')
  await p.locator('.tt-kpi').filter({hasText:'Profit'}).click()
  const pending=p.waitForEvent('download')
  await p.getByRole('button',{name:'CSV'}).click()
  const file=await pending
  expect(file.suggestedFilename()).toBe('tubatek-profit-2025.csv')
  const lines=(await readFile(await file.path(),'utf8')).trimEnd().split('\r\n')
  expect(lines).toHaveLength(14)
  expect(lines[1]).toBe('"2025-01",-3')
  const total=await p.locator('.ledger tfoot td').innerText()
  expect(lines.at(-1)).toBe('"Total",'+total)
 })
 test('print view includes year and units, hides controls and produces A4 in Chromium',async({page:p,browserName},info)=>{
  await p.getByLabel('Reporting year').selectOption('2025')
  await p.locator('.tt-kpi').filter({hasText:'Profit'}).click()
  await p.emulateMedia({media:'print'})
  await expect(p.locator('.report-tools h2')).toContainText('2025')
  await expect(p.locator('.ledger thead')).toContainText('million VND')
  await expect(p.locator('.bar')).toBeHidden()
  await expect(p.locator('.report-tools select')).toBeHidden()
  if(browserName==='chromium'){
   const pdf=await p.pdf({preferCSSPageSize:true,printBackground:true})
   expect(pdf.toString('latin1')).toMatch(/\/MediaBox\s*\[\s*0 0 59[45][\d.]* 84[12][\d.]*/)
   await writeFile(info.outputPath('report.pdf'),pdf)
  }
 })
})
