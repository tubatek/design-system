<script setup lang="ts">
import {computed,ref,nextTick,useId} from 'vue'
import Field from './Field.vue'
const props=defineProps<{label:string,required?:boolean,error?:string,hint?:string,options:readonly {label:string,value:string}[],emptyLabel?:string}>()
const value=defineModel<string>({required:true})
const list='tt-list-'+useId()
const query=ref(''),open=ref(false),active=ref(0)
const selected=computed(()=>props.options.find(o=>o.value===value.value)?.label||'')
const fold=(s:string)=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('đ','d')
const rows=computed(()=>props.options.filter(o=>fold(o.label).includes(fold(query.value.trim()))))
function show(){
  if(open.value)return
  query.value=''
  active.value=Math.max(0,props.options.findIndex(o=>o.value===value.value))
  open.value=true
  scroll()
}
function scroll(){
  nextTick(()=>document.getElementById(list+'-'+active.value)?.scrollIntoView({block:'nearest'}))
}
function choose(i:number){
  if(rows.value[i])value.value=rows.value[i].value
  open.value=false
}
function key(e:KeyboardEvent){
  if(e.isComposing)return
  if(e.key==='Escape'&&open.value){
    e.stopPropagation()
    e.preventDefault()
    open.value=false
  }else if(e.key==='Enter'&&open.value){
    e.preventDefault()
    choose(active.value)
  }else if(['ArrowDown','ArrowUp'].includes(e.key)){
    e.preventDefault()
    if(!open.value)return show()
    const count=rows.value.length
    if(count)active.value=(active.value+(e.key==='ArrowDown'?1:-1)+count)%count
    scroll()
  }
}
</script>
<template>
 <Field :label="label" :error="error" :hint="hint" v-slot="{control}">
  <input v-bind="control" role="combobox" :aria-required="required||undefined" autocomplete="off" aria-autocomplete="list"
   :value="open?query:selected" :aria-controls="list" :aria-expanded="open"
   :aria-activedescendant="open&&rows[active]?list+'-'+active:undefined"
   @click="show" @input="open=true;query=($event.target as HTMLInputElement).value;active=0"
   @keydown="key" @blur="open=false">
  <div v-show="open" class="tt-options">
   <div role="listbox" :aria-label="label" :id="list">
    <div v-for="(o,i) in rows" :key="o.value" role="option" :id="list+'-'+i"
      :aria-selected="o.value===value" :class="{'tt-active':active===i}"
      @mousedown.prevent @click="choose(i)">{{o.label}}</div>
   </div>
   <div v-if="!rows.length" role="status">{{emptyLabel||'No matches'}}</div>
  </div>
 </Field>
</template>
