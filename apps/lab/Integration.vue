<script setup lang="ts">
import {h,createApp,onMounted,onBeforeUnmount,ref,watch} from 'vue'
import {createElement} from 'react'
import {createWorkspace,type Application} from '@tubatek/mfe'
import {createDesignHost,designApp,type Appearance} from '../../packages/ui/mfe'
import {vueDesignApp} from '../../packages/ui/vue-adapter'
import {reactDesignApp} from '../../packages/ui/react'
import {elementDesignApp} from '../../packages/ui/elements'
import {createTheme,type Theme} from '../../packages/theme'
import {lang as l,vi} from './data'

const props=defineProps<{theme:Appearance['theme'],rtl:boolean,config:Theme}>()
const defaults=():Appearance=>({theme:props.theme,locale:vi.value?'vi':'en',dir:props.rtl?'rtl':'ltr'})
const names=['Vue','React','Web Components']
const hosts=names.map(()=>createDesignHost(defaults()))
const roots:HTMLElement[]=[]
const workspaces:ReturnType<typeof createWorkspace>[]=[]
const legacy=ref(false)
const revisions=ref(0)
function summary(a:Appearance,i:number){
 const total=new Intl.NumberFormat(a.locale,{style:'currency',currency:'VND'}).format([12800000,8400000,3200000][i])
 const title=a.locale==='vi'?['Doanh thu','Đã thu','Chi phí']:['Revenue','Collected','Expenses']
 return title[i]+' · '+total
}
const style='display:block;padding:18px;border-radius:12px;background:var(--tt-selected);color:var(--tt-link);overflow-wrap:anywhere;font-weight:650'
const view=(a:Appearance)=>h('strong',{style},summary(a,0))
// Baseline adapter reads the host on each invalidation instead of using a shallow ref.
function baseline(){
 const host=hosts[0]
 return designApp(host,root=>{
  const app=createApp({render:()=>view(host.snapshot())})
  const vm=app.mount(root)
  const stop=host.subscribe(()=>vm.$forceUpdate())
  return ()=>{stop();app.unmount()}
 })
}
function adapter(i:number):Application{
 const host=hosts[i]
 if(i===0)return legacy.value?baseline():vueDesignApp(host,view)
 if(i===1)return reactDesignApp(host,({appearance})=>createElement('strong',{className:'react-total'},summary(appearance,1)))
 return elementDesignApp(host,'tt-lab-metric',a=>{
  const el=document.createElement('strong')
  el.style.cssText=style
  el.textContent=summary(a,2)
  return el
 })
}
function syncPalette(i:number){
 const root=roots[i]?.querySelector<HTMLElement>('[data-tt-contract]')
 if(root)createTheme(root).apply({...props.config,mode:hosts[i].snapshot().theme})
}
watch([()=>props.config,revisions],()=>names.forEach((_,i)=>syncPalette(i)))
async function start(i:number){
 workspaces[i]?.stop()
 const app=adapter(i)
 const ws=createWorkspace(roots[i],[{id:'metric',path:'/lab',load:async()=>app}])
 workspaces[i]=ws
 await ws.start()
 syncPalette(i)
}
function rollback(){legacy.value=!legacy.value;void start(0)}
function reset(){hosts.forEach(host=>host.update(defaults()));revisions.value++}
watch([()=>props.theme,()=>props.rtl,vi],reset)
const original=location.pathname
onMounted(()=>{
 history.replaceState(history.state,'','/lab'+location.search+location.hash)
 names.forEach((_,i)=>void start(i))
})
onBeforeUnmount(()=>{
 workspaces.forEach(ws=>ws.stop())
 if(location.pathname==='/lab')history.replaceState(history.state,'',original+location.search+location.hash)
})
function toggle(i:number){
 const host=hosts[i]
 host.update({theme:host.snapshot().theme==='dark'?'light':'dark'})
 revisions.value++
}
</script>
<template>
 <section class="integration">
  <div class="heading">
   <h2>TubaTek MFE · 1.0.0</h2>
   <button class="btn" @click="reset">{{l('Sync with Lab','Đồng bộ với Lab')}}</button>
  </div>
  <p>{{l('Change one app’s theme or use the Lab controls to update all three.','Đổi giao diện từng ứng dụng hoặc dùng tùy chọn của Lab để cập nhật cả ba.')}}</p>
  <div class="frameworks" :data-revision="revisions">
   <section v-for="(name,i) in names" :key="name" class="panel" :aria-label="name">
    <div class="eyebrow">0{{i+1}} / {{['Vue 3','Strict Mode','Shadow DOM'][i]}}</div>
    <h3>{{name}}</h3>
    <div :ref="node=>{if(node)roots[i]=node as HTMLElement}" class="outlet"></div>
    <button class="btn" :aria-pressed="hosts[i].snapshot().theme==='dark'" @click="toggle(i)">{{l('Dark theme','Giao diện tối')}}</button>
   </section>
  </div>
  <div class="panel">
   <div class="heading"><h2>{{l('Adapter rollback','Khôi phục adapter')}}</h2>
    <button class="btn primary" @click="rollback">{{legacy?l('Restore 1.1.0','Khôi phục 1.1.0'):l('Roll back to 1.0.0','Quay lại 1.0.0')}}</button>
   </div>
   <p role="status">Vue · {{legacy?'1.0.0':'1.1.0'}} · {{l('Theme contract','Hợp đồng giao diện')}} {{hosts[0].version}}</p>
  </div>
 </section>
</template>
<style scoped>
.integration,.frameworks,.panel{display:grid;gap:16px;min-width:0;overflow-wrap:anywhere}
.frameworks{grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr))}
.panel{padding:20px;align-content:start}
.heading{flex-wrap:wrap;gap:12px;margin:0}
h2,h3,p{margin:0}
.outlet :deep(.react-total){display:block;padding:18px;border-radius:12px;background:var(--tt-selected);color:var(--tt-link);overflow-wrap:anywhere;font-weight:650}
.btn[aria-pressed=true]{background:var(--tt-ink);color:var(--tt-surface)}
</style>
