<script setup lang="ts">
import {computed,ref,useId,watch,nextTick} from 'vue'
import {resolveTrail,type ShellPage,type Workspace} from './shell'
import Dialog from './Dialog.vue'
import Region from './Region.vue'
const props=defineProps<{
 label:string
 pages:readonly ShellPage[]
 permissions:readonly string[]
 workspaces:readonly Workspace[]
 workspace:string
 route:string
 href:(id:string)=>string
 locale?:'vi'|'en'
 embedded?:boolean
}>()
const emit=defineEmits<{'update:workspace':[id:string],retry:[]}>()
const id='tt-content-'+useId()
const opened=ref(false)
const trigger=ref<HTMLButtonElement>()
const content=ref<HTMLElement>()
const l=(en:string,vi:string)=>props.locale==='vi'?vi:en
const valid=computed(()=>props.workspaces.filter(w=>w.id===props.workspace).length===1)
const trail=computed(()=>valid.value?resolveTrail(props.pages,props.permissions,props.route):[])
const menu=computed(()=>valid.value?props.pages.filter(p=>!p.hidden&&resolveTrail(props.pages,props.permissions,p.id).length):[])
const active=computed(()=>[...trail.value].reverse().find(p=>!p.hidden)?.id)
const scope=computed(()=>JSON.stringify([props.workspace,props.permissions,props.route]))
function focus(){content.value?.focus()}
function navigationUrl(id:string){
 const href=props.href(id)
 try{
  const url=new URL(href,'https://example.invalid/')
  return ['https:','http:'].includes(url.protocol)?href:undefined
 }catch{return undefined}
}
function enter(){
 opened.value=false
 nextTick(focus)
}
watch(opened,async open=>{
 if(open)return
 // Wait for Dialog to restore focus before checking the current container layout.
 await nextTick()
 if(trigger.value&&!trigger.value.getClientRects().length)focus()
})
watch(scope,()=>{opened.value=false})
watch(()=>props.route,()=>nextTick(focus))
function switchWorkspace(e:Event){
 const key=(e.target as HTMLSelectElement).value
 if(props.workspaces.some(w=>w.id===key))emit('update:workspace',key)
}
</script>
<template>
 <div class="tt-shell">
  <a class="tt-skip" :href="'#'+id" @click.prevent="focus">{{l('Skip to workspace content','Đến nội dung không gian')}}</a>
  <div class="tt-top">
   <button ref="trigger" type="button" class="tt-open" :aria-expanded="opened" aria-haspopup="dialog"
    @click="($event.currentTarget as HTMLElement).focus();opened=true">{{l('Menu','Danh mục')}}</button>
   <strong>{{label}}</strong>
   <select :aria-label="l('Workspace','Không gian làm việc')" :value="workspace" @change="switchWorkspace">
    <option v-for="w in workspaces" :key="w.id" :value="w.id">{{w.label}}</option>
   </select>
   <slot name="tools"/>
  </div>
  <div class="tt-layout">
   <nav class="tt-side" :aria-label="l('Workspace navigation','Điều hướng ứng dụng')">
    <a v-for="page in menu" :key="page.id" :href="navigationUrl(page.id)" @click="enter"
     :aria-current="active===page.id?(route===page.id?'page':'location'):undefined">
     <slot name="icon" :page="page"/>{{page.label}}
    </a>
   </nav>
   <component :is="embedded?'section':'main'" ref="content" :id="id" tabindex="-1" class="tt-view" :aria-label="label">
    <template v-if="trail.length">
     <nav class="tt-path" :aria-label="l('Breadcrumb','Đường dẫn')">
      <template v-for="(page,i) in trail" :key="page.id">
       <span v-if="i" class="tt-directional" aria-hidden="true">›</span>
       <span v-if="page.id===route" aria-current="page">{{page.label}}</span>
       <a v-else :href="navigationUrl(page.id)" @click="enter">{{page.label}}</a>
      </template>
     </nav>
     <Region :key="scope" :locale="locale" @retry="emit('retry')">
      <slot :page="trail[trail.length-1]" :workspace="workspace"/>
     </Region>
    </template>
    <div v-else role="alert" class="tt-refused">
     <strong>403</strong>
     <p>{{l('Access denied','Không có quyền truy cập')}}</p>
    </div>
   </component>
  </div>
  <Dialog v-model:open="opened" :title="l('Menu','Danh mục')" :close-label="l('Close menu','Đóng danh mục')">
   <nav class="tt-links" :aria-label="l('Workspace menu','Menu ứng dụng')">
    <a v-for="page in menu" :key="page.id" :href="navigationUrl(page.id)" @click="enter"
     :aria-current="active===page.id?(route===page.id?'page':'location'):undefined">
     <slot name="icon" :page="page"/>{{page.label}}
    </a>
   </nav>
  </Dialog>
 </div>
</template>
