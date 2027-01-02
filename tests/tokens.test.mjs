import {source,compile} from '../scripts/tokens.mjs'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const read=p=>readFileSync(p,'utf8')
test('compiled artifacts match the Lab',()=>{
 const css=compile(source)
 assert.equal(new Set(css.match(/--tt-[\w-]+:/g)).size,112)
 assert.equal(Object.keys(source.modes.light).length,20)
 assert.deepEqual(JSON.parse(read('dist/tokens/tokens.json')),source)
 for(const ext of ['json','css'])assert.equal(read('dist/tokens/tokens.'+ext),read('dist/lab/tokens/tokens.'+ext))
})
test('invalid references and measurements fail closed',()=>{
 for(const change of [t=>delete t.modes.dark.action,t=>t.modes.light.ink='absent',t=>t.space[1]=-1,t=>t.type.body=[16,8,400]]){
  const t=structuredClone(source)
  change(t)
  assert.throws(()=>compile(t))
 }
})
for(const [mode,roles] of Object.entries(source.modes))test(mode+' text contrast',()=>{
 function L(role){
  const [family,key]=roles[role].split('-')
  return source.color[family][key].slice(1).match(/../g).map(s=>parseInt(s,16)/255)
   .map(n=>n<=0.04045?n/12.92:((n+0.055)/1.055)**2.4)
   .reduce((sum,n,i)=>sum+n*[0.2126,0.7152,0.0722][i],0)
 }
 for(const [a,b] of [['ink','surface'],['secondary','canvas'],['link','selected'],['action','onAction'],...['success','warning','danger'].map(s=>[s,s+'Bg'])]){
  const ratio=(Math.max(L(a),L(b))+.05)/(Math.min(L(a),L(b))+.05)
  assert.ok(ratio>=4.5,a+' '+b+' '+ratio)
 }
})
test('roadmap covers every backlog item',()=>{
 const rows=read('docs/backlog.csv').trim().split(/\r?\n/).slice(1)
 assert.equal(new Set(rows.map(r=>r.split(',')[0])).size,72)
 const plan=JSON.parse(read('docs/roadmap.json'))
 assert.equal(plan.length,12)
 for(const {id} of plan)assert.equal(rows.filter(r=>r.startsWith(id)).length,6)
 for(const row of rows)assert.ok(read('docs/roadmap.md').includes(row.split(',')[0]))
})
