import {copyFileSync,mkdirSync,writeFileSync,mkdtempSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {resolve} from 'node:path'
import {build} from 'vite'
import {chromium} from 'playwright'
const root=mkdtempSync('dist/consumer-')
let pack
if(process.argv.includes('--release')){
 const {installPreview}=await import('./distribution.mjs')
 pack=installPreview(root)
}else{
 pack=JSON.parse(execFileSync(process.execPath,[process.env.npm_execpath,'pack','./dist/ui','--json','--ignore-scripts','--pack-destination',root],{encoding:'utf8'}))[0]
 const pkg=root+'/node_modules/@tubatek/ui'
 mkdirSync(pkg,{recursive:true})
 execFileSync('tar',['-xzf',resolve(root,pack.filename),'-C',resolve(pkg),'--strip-components=1'])
}
writeFileSync(root+'/index.html','<div id="app"></div><script type="module" src="./main.ts"></script>')
copyFileSync('scripts/adapters.ts',root+'/adapters.ts')
writeFileSync(root+'/main.ts',`import './adapters'
import {createApp,h} from 'vue'
import {TtButton,TtBadge,TtDialog,TtLink,TtToast,TtInput,TtDate,TtSelect,TtMoney,parseMoney,TtDataGrid,TtAppShell,TtWizard,TtDocument,TtDetailPage,TtApproval,TtListState,TtKpi,TtComparisonChart,TtLocale} from '@tubatek/ui'
import '@tubatek/ui/style.css'
${process.argv.includes('--release')?`import {createTheme, palettes} from '@tubatek/ui/theme'
const scope=createTheme(document.documentElement)
scope.apply({mode:'light',density:'comfortable',palette:'forest-gold'})
if(!palettes.heritage || getComputedStyle(document.documentElement).getPropertyValue('--tt-action').trim()!=='#006b4f')throw Error('Theme entry')
scope.reset()`:''}
createApp({render:()=>h(TtAppShell,{label:'Demo',route:'home',pages:[{id:'home',label:'Home'},{id:'blocked',label:'Invalid destination'}],permissions:[],workspace:'a',workspaces:[{id:'a',label:'A'}],href:(id:string)=>id==='blocked'?'data:text/plain,invalid':'#'+id},()=>[
 h(TtListState,{state:'ready'},()=>h(TtDetailPage,{title:'Example',backLabel:'Back'},()=>[
 h(TtDocument,{title:'Demo',lines:[{label:'Item',quantity:2,unitPrice:60}]}),h(TtApproval,{recordId:'A'})])),
 h(TtWizard,{step:0,steps:['First','Second'],finishLabel:'Done'}),
 h(TtDataGrid,{label:'Orders',rows:[{id:'A'}],columns:[{key:'id',label:'ID'}]}),
 h(TtLocale,{lang:'ar'},()=> 'مرحبا'),
 h(TtKpi,{label:'Demo',value:30,previous:20,selected:true,period:'2025',formatValue:String}),
 h(TtComparisonChart,{title:'Demo',unit:'VND',currentLabel:'2026',previousLabel:'2025',data:[{label:'Jan',value:30,previous:20}]}),
 h(TtInput,{label:'Name',modelValue:''}),h(TtDate,{label:'Date',modelValue:''}),
 h(TtSelect,{label:'City',modelValue:'',options:[]}),h(TtMoney,{label:'Limit',modelValue:parseMoney('1','USD')!,currency:'USD'}),
 h(TtButton,{},()=> 'Hello'),h(TtBadge,{tone:'info',label:'Demo'}),
 h(TtDialog,{open:false,title:'Title'}),h(TtLink,{href:'#app'},()=> 'Back'),
 h(TtToast,{message:'Ready'})
])}).mount('#app')`)
execFileSync(process.execPath,['node_modules/typescript/bin/tsc','--noEmit','--strict','--target','ES2022','--moduleResolution','bundler','--module','ESNext',root+'/main.ts'],{stdio:'inherit'})
await build({root,configFile:false,define:{'process.env.NODE_ENV':'"development"'},logLevel:'error',build:{outDir:'out'}})
const {preview}=await import('vite')
const server=await preview({root,configFile:false,build:{outDir:'out'},preview:{port:process.platform==='linux'?4193:4192,host:'127.0.0.1'}})
try{
 const browser=await chromium.launch()
 try{
  const p=await browser.newPage()
  await p.goto(server.resolvedUrls.local[0])
  await p.locator('main:has(.tt-button):has(.tt-badge):has(.tt-dialog):has(.tt-link):has(.tt-toast)').waitFor({timeout:5000})
  const blocked=p.getByText('Invalid destination',{exact:true})
  if(!await blocked.count()||await blocked.first().getAttribute('href')!==null)throw Error('Unsupported navigation scheme')
  if(await p.getByRole('main').count()!==1)throw Error('Missing main')
  await p.locator('.tt-detail tfoot td').filter({hasText:'120'}).waitFor({timeout:5000})
  await p.locator('.tt-locale[lang=ar][dir=rtl]').waitFor({timeout:5000})
  await p.locator('.tt-wizard').waitFor({timeout:5000})
  await p.locator('.tt-chart svg rect').waitFor({timeout:5000})
  await p.locator('[role=grid] [data-id=A]').waitFor({timeout:5000})
  if(await p.locator('.tt-field input').count()!==4)throw Error('Missing inputs')
  if(await p.getByRole('button',{name:'Hello',exact:true}).evaluate(n=>getComputedStyle(n).minHeight)!=='44px')throw Error('CSS missing')
  await p.waitForFunction(()=>document.title.length>0,null,{timeout:15000})
  if(await p.title()!=='verified')throw Error(await p.title())
  console.log('100 cycles per adapter with Strict Mode passed')
  console.log('Packed Vue consumer passed',pack.filename)
 }finally{await browser.close()}
}finally{await server.close()}
