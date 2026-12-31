import {readFileSync,readdirSync,appendFileSync} from 'node:fs'
import {parse} from 'vue/compiler-sfc'
import ts from 'typescript'

const rows=[]
const functions=[], blocks=new Map()
for(const folder of ['ui']){
  for(const name of readdirSync('packages/'+folder).filter(n=>/\.(ts|vue)$/.test(n)&&!n.endsWith('.d.ts'))){
    const file=folder+'/'+name
    let text=readFileSync('packages/'+file,'utf8')
    if(name.endsWith('.vue')){
      const {descriptor,errors}=parse(text,{filename:name,pad:'line'})
      if(errors.length)throw errors[0]
      text=[descriptor.script,descriptor.scriptSetup].filter(Boolean).map(b=>b.content).join('\n')
    }
    const source=ts.createSourceFile(file+'.ts',text,ts.ScriptTarget.Latest,true)
    if(source.parseDiagnostics.length)throw Error('Cannot parse '+file)
    function visit(node){
      if(ts.isFunctionLike(node)&&node.body){
        const line=n=>source.getLineAndCharacterOfPosition(n).line+1
        const start=line(node.getStart())
        const location=file+'#L'+start
        let branches=0
        function count(child){
          if(ts.isFunctionLike(child))return
          if(ts.isIfStatement(child)||ts.isIterationStatement(child,false)||ts.isConditionalExpression(child)||
            ts.isCaseClause(child)||ts.isCatchClause(child))branches++
          ts.forEachChild(child,count)
        }
        count(node.body)
        functions.push({location,branches,lines:line(node.end)-start+1})
        const key=node.body.getText(source)
        if(key.length>=120){
          if(!blocks.has(key))blocks.set(key,[])
          blocks.get(key).push(location)
        }
      }
      ts.forEachChild(node,visit)
    }
    visit(source)
  }
}
const copies=[...blocks.values()].filter(list=>list.length>1)
rows.push('','### Maintainability','','Function | Branch points | Lines','---|---:|---:')
for(const f of functions.sort((a,b)=>b.branches-a.branches||b.lines-a.lines).slice(0,8))
  rows.push(f.location+' | '+f.branches+' | '+f.lines)
rows.push('',functions.length+' functions, '+copies.length+' repeated body groups (120+ characters).',
  ...copies.slice(0,10).map(group=>'- '+group.join(', ')))
const text=rows.join('\n')+'\n'
console.log(text)
if(process.env.GITHUB_STEP_SUMMARY)appendFileSync(process.env.GITHUB_STEP_SUMMARY,text)
