<script setup lang="ts">
import {ref,useId,watch,onBeforeUnmount} from 'vue'
const props=defineProps<{open:boolean,title:string,closeLabel?:string}>()
const emit=defineEmits<{'update:open':[open:boolean]}>()
const el=ref<HTMLDialogElement>()
const id=useId()
let previous:HTMLElement|null=null
function close(){
  if(!el.value?.open)return
  el.value.close()
  previous?.focus()
  previous=null
}
watch([el,()=>props.open],([dialog,open])=>{
  if(!open)return close()
  if(dialog&&!dialog.open){
    const active=dialog.ownerDocument.activeElement
    previous=active instanceof HTMLElement?active:null
    dialog.showModal()
  }
},{flush:'post'})
onBeforeUnmount(close)
function trap(e:KeyboardEvent){
  const root=el.value!
  const stops=Array.from(root.querySelectorAll<HTMLElement>('button,a[href],input,select,textarea,[tabindex]'))
    .filter(n=>n.tabIndex>=0&&!n.matches(':disabled')&&n.getClientRects().length)
  const first=stops[0],last=stops.at(-1)
  if(e.target===(e.shiftKey?first:last)){
    e.preventDefault()
    ;(e.shiftKey?last:first)?.focus()
  }
}
</script>
<template>
 <dialog class="tt-dialog" ref="el" :aria-labelledby="id" @keydown.tab="trap"
   @cancel.prevent="emit('update:open',false)">
  <header><h2 :id="id">{{title}}</h2>
   <button class="tt-dismiss" type="button" :aria-label="closeLabel||'Close'" @click="emit('update:open',false)">×</button>
  </header>
  <slot/>
 </dialog>
</template>
