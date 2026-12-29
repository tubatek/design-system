import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
export const source=JSON.parse(readFileSync('packages/tokens/foundations.json','utf8'))
const kebab=s=>s.replace(/[A-Z]/g,m=>'-'+m.toLowerCase())
export function compile(t){
  const base={},modes={}
  for(const [family,palette] of Object.entries(t.color))for(const [step,value] of Object.entries(palette)){
    assert.match(value,/^#[0-9a-f]{6}$/)
    base['color-'+family+'-'+step]=value
  }
  for(const key of ['space','radius'])for(const [id,n] of Object.entries(t[key])){
    assert(Number.isInteger(n)&&n>=0)
    base[key+'-'+id]=n+'px'
  }
  for(const [id,font] of Object.entries(t.font))base['font-'+id]=font
  for(const [id,[size,line,weight]] of Object.entries(t.type)){
    assert(line>=size && weight>=100 && weight<=900)
    base['type-'+id]=weight+' '+size/16+'rem/'+line/size+' var(--tt-font-sans)'
  }
  for(const [mode,refs] of Object.entries(t.modes)){
    assert.deepEqual(Object.keys(refs).sort(),Object.keys(t.modes.light).sort())
    modes[mode]={}
    for(const [role,ref] of Object.entries(refs)){
      assert(Object.hasOwn(base,'color-'+ref),'Missing color '+ref)
      modes[mode][kebab(role)]='var(--tt-color-'+ref+')'
    }
  }
  const css=(sel,obj)=>sel+' {\n'+Object.entries(obj).map(([key,val])=>{
    assert.match(key,/^[a-z0-9-]+$/)
    return '  --tt-'+key+': '+val+';'
  }).join('\n')+'\n}\n'
  return css(':root, :host',base)+css(':root, :host, [data-tt-theme="light"]',modes.light)+css('[data-tt-theme="dark"], :host([data-tt-theme="dark"])',modes.dark)
}
const css=compile(source)
for(const dir of ['dist/tokens','apps/lab/public/tokens']){
  mkdirSync(dir,{recursive:true})
  writeFileSync(dir+'/tokens.css',css)
  writeFileSync(dir+'/tokens.json',JSON.stringify(source,null,2)+'\n')
}
