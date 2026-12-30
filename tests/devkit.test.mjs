import {test} from 'node:test'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {writeFileSync,mkdtempSync,readFileSync} from 'node:fs'
import {build} from 'vite'
import {compileScript,parse} from '@vue/compiler-sfc'
import {catalog,suggest,drift} from '../packages/devkit/engine.mjs'
const run=(...args)=>spawnSync(process.execPath,['packages/devkit/cli.mjs',...args],{encoding:'utf8'})
test('create in empty directory, build offline and refuse overwrite',async()=>{
 const root=mkdtempSync('dist/starter-')
 assert.equal(run('create',root).status,0)
 assert.notEqual(run('create',root).status,0)
 await build({root,logLevel:'error'})
 assert.match(readFileSync(root+'/dist/index.html','utf8'),/assets\//)
 assert.equal(run('check',root+'/main.js').status,0)
 writeFileSync(root+'/bad.css','main{color:var(--tt-broken)}')
 const result=run('check',root+'/bad.css')
 assert.equal(result.status,1)
 assert.match(result.stderr,/--tt-broken/)
})
test('21 catalog prompts generate approved Vue snippets',()=>{
 const requests=['nút lưu','liên kết','nhãn trạng thái','hộp thoại','notification','nhãn trường','nhập email','ngày tháng','tiền tệ','chọn thành phố','bảng dữ liệu','khung điều hướng','vùng lỗi','loading','chi tiết','các bước','phê duyệt','hóa đơn','chỉ số','biểu đồ','ngôn ngữ']
 assert.equal(requests.length,catalog.components.length)
 requests.forEach((q,i)=>{
  const c=catalog.components[i]
  const result=suggest(q+' --tt-malicious')
  assert.equal(result?.name,c.name,q)
  assert.deepEqual(drift(result.code),[])
  assert.ok(c.api&&c.keys&&c.vi&&c.en)
  const {descriptor,errors}=parse(result.code)
  assert.deepEqual(errors,[])
  compileScript(descriptor,{id:'tt',inlineTemplate:true})
 })
 assert.equal(suggest('unknown'),null)
 assert.equal(suggest('TtButton TtBadge'),null)
 assert.deepEqual(drift('TtGhost --tt-wrong'),['TtGhost','--tt-wrong'])
})
test('MCP stdio initialization, resources and strict read-only tools',()=>{
 const version=catalog.version
 const call=(query,extra={})=>['tools/call',{name:'component',arguments:{version,query,...extra}}]
 const messages=[['initialize',{protocolVersion:'2025-06-18',capabilities:{},clientInfo:{name:'test',version:'1'}}],['notifications/initialized'],['tools/list'],['resources/list'],['resources/read',{uri:'tubatek://catalog/'+version}],call('TtInput'),call('../package.json'),call('TtButton',{version:'9'}),call('TtButton',{file:'x'}),['resources/read',{uri:'file:///etc/passwd'}],['tools/call',{name:'suggest',arguments:{version,query:'hóa đơn'}}],['write'],call('C:\\tmp'),call('%2e%2e'),['prompts/list'],['prompts/get',{name:'design_vue',arguments:{components:'TtInput,TtButton',request:'Email form'}}],['prompts/get',{name:'design_vue',arguments:{components:'../bad',request:'bad'}}]]
 const input=messages.map(([method,params],id)=>JSON.stringify({jsonrpc:'2.0',method,params,id:id===1?undefined:id})).join('\n')+'\n'
 const out=spawnSync(process.execPath,['packages/devkit/mcp.mjs'],{input,encoding:'utf8'})
 assert.equal(out.status,0)
 const replies=out.stdout.trim().split('\n').map(line=>JSON.parse(line))
 assert.equal(replies.length,messages.length-1)
 const byId=Object.fromEntries(replies.map(r=>[r.id,r]))
 assert.equal(byId[2].result.tools.length,2)
 assert.deepEqual(JSON.parse(byId[4].result.contents[0].text),catalog)
 assert.match(byId[5].result.content[0].text,/TtInput/)
 assert.match(byId[10].result.content[0].text,/TtDocument/)
 assert.equal(byId[14].result.prompts[0].name,'design_vue')
 assert.match(byId[15].result.messages[0].content.text,/TtButton/)
 for(const id of [6,7,8,9,11,12,13,16])assert.ok(byId[id].error)
})
