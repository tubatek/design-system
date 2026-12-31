import {test} from 'node:test'
import assert from 'node:assert/strict'
import {limits,coverageFloor,gate} from '../scripts/ui-budgets.mjs'

const row={...limits,version:'1.0.0',digest:'example',coverage:coverageFloor,tar:100,tarBr:50}
test('reject missing, invalid and over-budget results on either side',()=>{
  gate(row,row)
  for(const [key,max] of Object.entries(limits)){
    for(const value of [undefined,0,NaN,max+1]){
      const bad={...row,[key]:value}
      assert.throws(()=>gate(bad,row),new RegExp(key))
      assert.throws(()=>gate(row,bad),new RegExp(key))
    }
  }
  for(const coverage of [undefined,NaN,coverageFloor-1,101])
    assert.throws(()=>gate({...row,coverage},row),/coverage/)
})
test('verify reviewed package identity and sizes independently of runner timings',()=>{
  gate({...row,cold:40},row)
  for(const field of ['version','digest','js','css','tgz','tar','tarBr'])
    assert.throws(()=>gate({...row,[field]:1},row),/Unreviewed/)
})
