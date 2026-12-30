import catalog from './catalog.json' with {type:'json'}
export {catalog}
if(catalog.version!=='1.0.0-rc.1')throw Error('Unsupported catalog')
const words=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('đ','d').match(/[a-z0-9]+/g)??[]
const bindings={
 TtDialog:"const open=ref(true)",
 TtToast:"const close=()=>console.log('dismiss')",
 TtInput:"const email=ref('')",
 TtDate:"const day=ref('')",
 TtMoney:"const amount=ref('0')",
 TtSelect:"const cities=[{label:'Hà Nội',value:'HN'}], city=ref('')",
 TtDataGrid:"const rows=[{id:'1',name:'A'}], columns=[{key:'name',label:'Name'}]",
 TtAppShell:"const pages=[{id:'home',label:'Home'}], spaces=[{id:'a',label:'A'}], href=id=>'#'+id",
 TtRegion:"const reload=()=>console.log('retry')",
 TtDetailPage:"const back=()=>history.back()",
 TtWizard:"const steps=['Start','Review'], step=ref(0)",
 TtApproval:"const approve=id=>console.log(id)",
 TtDocument:"const lines=[{label:'Item',quantity:1,unitPrice:10}]",
 TtComparisonChart:"const points=[{label:'A',value:20,previous:10}]"
}
export function suggest(query){
 if(typeof query!=='string'||query.length>512)return null
 const terms=new Set(words(query))
 const ranked=catalog.components.map(c=>{
  const keys=new Set(words(c.name+' '+c.name.slice(2)+' '+c.keywords))
  const score=[...terms].reduce((n,w)=>n+(keys.has(w)?1:0),0)
  return {c,score}
 }).sort((a,b)=>b.score-a.score)
 const first=ranked[0]
 if(!first.score||first.score===ranked[1].score)return null
 const {name,example}=first.c
 const tokens=['--tt-surface','--tt-ink','--tt-space-3']
 if(!tokens.every(key=>catalog.tokens.includes(key)))throw Error('Token drift')
 return {version:catalog.version,name,tokens,code:`<script setup>
import { ${name} } from '@tubatek/ui'
import '@tubatek/ui/style.css'
${bindings[name]?.includes('ref(')?"import {ref} from 'vue'\n":''}${bindings[name]??''}
</script>
<template>
  <section class="preview">${example}</section>
</template>
<style scoped>
.preview {background:var(${tokens[0]});color:var(${tokens[1]});padding:var(${tokens[2]})}
</style>`}
}
export function drift(text){
 return [...new Set(text.match(/--tt-[\w-]+|\bTt[A-Z]\w*/g)??[])]
  .filter(key=>!catalog.tokens.includes(key)&&!catalog.components.some(c=>c.name===key))
}
