import {chromium} from 'playwright'
import {build,preview} from 'vite'
import {copyFileSync,mkdtempSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
const root=mkdtempSync('dist/quickstart-')
const cli=(...args)=>execFileSync(process.execPath,['packages/devkit/cli.mjs',...args])
cli('create',root)
cli('check','docs/EmailDemo.vue')
copyFileSync('docs/EmailDemo.vue',root+'/Example.vue')
await build({root,logLevel:'error'})
const server=await preview({root,preview:{host:'127.0.0.1',port:process.platform==='linux'?4303:4302}})
try{
 const browser=await chromium.launch()
 try{
  const p=await browser.newPage()
  p.setDefaultTimeout(8000)
  await p.goto(server.resolvedUrls.local[0])
  const input=p.getByLabel('Email',{exact:true})
  await input.fill('bad')
  await input.press('Enter')
  await p.getByText('Enter a valid email address').waitFor()
  await input.fill('demo@example.com')
  await p.getByRole('button',{name:'Save'}).press('Space')
  await p.getByText('Saved for this session').waitFor()
  await p.getByRole('button',{name:'Close'}).click()
  await p.getByText('Saved for this session').waitFor({state:'hidden'})
  console.log('Email example passed')
 }finally{await browser.close()}
}finally{await server.close()}
