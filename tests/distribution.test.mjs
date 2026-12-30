import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {frozen,verifyPrivate} from '../scripts/distribution.mjs'
const api=JSON.parse(readFileSync('docs/rc/api.json'))
const files=['package.json','style.css',...Object.keys(api.types),...Object.keys(api.runtime)]
const pkg={name:'@tubatek/ui',version:'1.0.0-rc.1',private:true,license:'UNLICENSED',type:'module',
 peerDependencies:api.peerDependencies,peerDependenciesMeta:api.peerDependenciesMeta,
 exports:api.entries,sideEffects:['*.css']}
test('all eight frozen files match',frozen)
test('reviewed package surface',()=>assert.equal(verifyPrivate(pkg,files,api).length,39))
test('unexpected contents are blocked',()=>{
 for(const list of [[...files,'.npmrc'],files.slice(1),[...files,'src/internal.ts']])
  assert.throws(()=>verifyPrivate(pkg,list,api))
})
test('no publish lifecycle, public flag or peer drift',()=>{
 for(const override of [{scripts:{prepublishOnly:'echo invalid'}},{private:false},{peerDependencies:{}},{exports:{}},{name:'other'}])
  assert.throws(()=>verifyPrivate({...pkg,...override},files,api))
})
