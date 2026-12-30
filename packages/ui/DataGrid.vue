<script setup lang="ts">
import {computed,ref,shallowRef,watch,nextTick,onUnmounted} from 'vue'
import {fold,sortRows,type GridRow,type GridColumn,type GridSearch,type GridChange} from './grid'
import {latestValidation} from './forms'
const props=defineProps<{
 rows:readonly GridRow[]
 columns:readonly GridColumn[]
 label:string
 locale?:'vi'|'en'
 search?:GridSearch
}>()
const emit=defineEmits<{edit:[change:GridChange]}>()
const selection=defineModel<string[]>('selected',{default:()=>[]})
const selected=computed(()=>new Set(selection.value))
const l=(en:string,vi:string)=>props.locale==='vi'?vi:en
const fmt=computed(()=>new Intl.NumberFormat(props.locale==='vi'?'vi-VN':'en-US',{maximumFractionDigits:10}))
const query=ref(''),order=ref(''),direction=ref(0),page=ref(0),limit=ref(0)
const busy=ref(false),failed=ref(false)
const accepted=shallowRef<Set<string>>()
const requests=latestValidation<readonly string[]>()
const filtered=computed(()=>{
 const q=fold(query.value.trim())
 if(!q)return props.rows
 if(props.search)return props.rows.filter(r=>accepted.value?.has(r.id))
 return props.rows.filter(r=>props.columns.some(c=>fold(String(r[c.key]??'')).includes(q)))
})
const sorted=computed(()=>sortRows(filtered.value,order.value,direction.value))
const offset=computed(()=>page.value*limit.value)
const rows=computed(()=>limit.value?sorted.value.slice(offset.value,offset.value+limit.value):sorted.value)
const height=46
const viewport=ref<HTMLElement>()
const start=ref(0)
const windowRows=computed(()=>rows.value.slice(start.value,start.value+24))
const active=ref(0),column=ref(0)
const dialog=ref<HTMLDialogElement>()
const edit=ref<{label:string;id:string;key:string;draft:string}>()
const tracks=computed(()=>['44px',...props.columns.map(c=>'minmax('+(c.width||130)+'px,1fr)')].join(' '))
const minimum=computed(()=>44+props.columns.reduce((sum,c)=>sum+(c.width||130),0))
function resetPosition(){
 edit.value=undefined
 start.value=active.value=column.value=0
 if(viewport.value)viewport.value.scrollTop=0
}
function first(){page.value=0;resetPosition()}
watch([()=>props.rows,()=>props.search,query],async()=>{
 first()
 requests.cancel()
 accepted.value=undefined
 busy.value=failed.value=false
 const search=props.search,q=query.value.trim()
 if(!search||!q)return
 busy.value=true
 try{
  const response=await requests.run(signal=>search(q,signal))
  if(!response)return
  accepted.value=new Set(response.result)
 }catch{failed.value=true}
 busy.value=false
},{flush:'sync'})
onUnmounted(requests.cancel)
function reset(){
 query.value=order.value=''
 direction.value=0
 first()
}
function sort(key:string){
 direction.value=order.value!==key||!direction.value?1:direction.value===1?-1:0
 order.value=key
 first()
}
function toggle(id:string){
 const keys=new Set(selection.value)
 if(keys.has(id))keys.delete(id)
 else keys.add(id)
 selection.value=[...keys]
}
function scroll(){
 const y=Math.floor((viewport.value?.scrollTop||0)/height)
 start.value=Math.max(0,y-5)
 if(active.value<start.value||active.value>=start.value+24){
  active.value=y
  edit.value=undefined
 }
}
async function focusCell(i:number,j:number){
 const box=viewport.value
 if(!box||!rows.value.length)return
 i=Math.min(rows.value.length-1,Math.max(0,i))
 j=Math.min(props.columns.length,Math.max(0,j))
 const top=i*height
 const bottom=top+2*height-box.clientHeight
 if(box.scrollTop>top)box.scrollTop=top
 else if(box.scrollTop<bottom)box.scrollTop=bottom
 scroll()
 active.value=i
 column.value=j
 await nextTick()
 const cell=box.querySelector<HTMLElement>('[data-cell="'+i+'-'+j+'"]')
 cell?.focus({preventScroll:true})
 if(cell){
  cell.scrollIntoView({block:'nearest',inline:'nearest'})
  const left=cell.getBoundingClientRect().left-box.getBoundingClientRect().left
  if(left<0)box.scrollLeft+=left
  else if(left+cell.offsetWidth>box.clientWidth)box.scrollLeft+=left+cell.offsetWidth-box.clientWidth
 }
}
async function begin(i:number,j:number){
 const c=props.columns[j-1],row=rows.value[i]
 if(!c?.editable||c.key==='id'||c.numeric||!row)return
 activate(i,j)
 edit.value={label:c.label,id:row.id,key:c.key,draft:String(row[c.key]??'')}
 await nextTick()
 dialog.value?.showModal()
 dialog.value?.querySelector<HTMLInputElement>('.tt-editor')?.select()
}
async function finish(save:boolean){
 const state=edit.value
 if(!state)return
 const j=column.value
 dialog.value?.close()
 edit.value=undefined
 if(save)emit('edit',{id:state.id,key:state.key,value:state.draft})
 await nextTick()
 const i=rows.value.findIndex(r=>r.id===state.id)
 if(i<0&&!rows.value.length)viewport.value?.focus()
 else await focusCell(i<0?0:i,j)
}
function key(e:KeyboardEvent,i:number,j:number){
 if(e.isComposing)return
 if(e.target instanceof HTMLInputElement&&e.target.type==='text')return
 const last=props.columns.length
 const forward=getComputedStyle(viewport.value!).direction==='rtl'?-1:1
 const moves:Record<string,[number,number]>={
  ArrowUp:[i-1,j],ArrowDown:[i+1,j],ArrowLeft:[i,j-forward],ArrowRight:[i,j+forward],
  Home:[e.ctrlKey?0:i,0],End:[e.ctrlKey?rows.value.length-1:i,last],
  PageDown:[i+8,j],PageUp:[i-8,j]
 }
 if(Object.hasOwn(moves,e.key)){
  e.preventDefault()
  focusCell(...moves[e.key])
 }else if(e.key===' '||e.key==='Enter'||e.key==='F2'){
  e.preventDefault()
  if(e.key===' '||j===0)toggle(rows.value[i].id)
  else begin(i,j)
 }
}
function activate(i:number,j:number){active.value=i;column.value=j}
</script>
<template>
 <section class="tt-data">
  <div class="tt-tools">
   <input type="search" :aria-label="l('Filter rows','Lọc dòng')" :placeholder="l('Filter rows…','Lọc dòng…')" v-model="query">
   <button type="button" @click="reset">{{l('Reset','Đặt lại')}}</button>
   <span role="status">{{busy?l('Searching…','Đang tìm…'):failed?l('Search failed','Lỗi tìm kiếm'):fmt.format(sorted.length)+' '+l('rows','dòng')}}</span>
  </div>
  <div ref="viewport" class="tt-viewport" role="grid" :aria-label="label" :aria-rowcount="rows.length+1"
   :aria-colcount="columns.length+1" aria-multiselectable="true" :aria-busy="busy" tabindex="-1" @scroll="scroll"
   :style="{'--tt-track':tracks,'--tt-min':minimum+'px','--tt-row':height+'px'}">
   <div role="row" aria-rowindex="1" class="tt-head">
    <div role="columnheader" :aria-label="l('Select','Chọn')">#</div>
    <div v-for="c in columns" :key="c.key" role="columnheader" :class="{'tt-number':c.numeric}"
     :aria-sort="order===c.key&&direction?(direction===1?'ascending':'descending'):undefined">
     <button type="button" @click="sort(c.key)">{{c.label}} <span aria-hidden="true">{{order===c.key&&direction?(direction===1?'↑':'↓'):'↕'}}</span></button>
    </div>
   </div>
   <div role="rowgroup" class="tt-window" :style="{height:rows.length*height+'px'}">
    <div v-for="(r,n) in windowRows" :key="r.id" role="row" :data-id="r.id" :aria-selected="selected.has(r.id)"
     :aria-rowindex="start+n+2" :style="{top:(start+n)*height+'px'}">
     <div role="gridcell" :data-cell="(start+n)+'-0'" :tabindex="active===start+n&&column===0?0:-1"
      @focus="activate(start+n,0)" @keydown="key($event,start+n,0)">
      <input type="checkbox" tabindex="-1" :aria-label="l('Select ','Chọn ')+r.id" :checked="selected.has(r.id)" @change="toggle(r.id)">
     </div>
     <div v-for="(c,k) in columns" :key="c.key" role="gridcell" :data-cell="(start+n)+'-'+(k+1)"
      :aria-readonly="!c.editable||!!c.numeric||c.key==='id'" :class="{'tt-number':c.numeric}" :tabindex="active===start+n&&column===k+1?0:-1"
      @focus="activate(start+n,k+1)" @keydown="key($event,start+n,k+1)" @dblclick="begin(start+n,k+1)">
      <button v-if="c.editable&&!c.numeric&&c.key!=='id'" type="button" class="tt-edit-trigger" tabindex="-1"
       aria-haspopup="dialog" :aria-label="l('Edit ','Sửa ')+c.label+' '+r.id"
       @click.stop="begin(start+n,k+1)" @dblclick.stop @keydown.stop>{{l('Edit','Sửa')}}</button>
      <slot name="cell" :row="r" :column="c" :value="r[c.key]">{{typeof r[c.key]==='number'?fmt.format(Number(r[c.key])):r[c.key]||'—'}}</slot>
     </div>
    </div>
   </div>
  </div>
  <p v-if="!busy&&!rows.length">{{l('No rows','Không có dòng phù hợp')}}</p>
  <div class="tt-tools">
   <span>{{selected.size}} {{l('selected','đã chọn')}}</span>
   <select v-model="limit" @change="first" :aria-label="l('Rows per page','Số dòng mỗi trang')">
    <option :value="0">{{l('All rows','Tất cả')}}</option><option v-for="size in [25,50,100]" :key="size" :value="size">{{size}}</option>
   </select>
   <button type="button" :disabled="!page" @click="page--;resetPosition()">{{l('Previous','Trước')}}</button>
   <span>{{page+1}} / {{limit?Math.max(1,Math.ceil(sorted.length/limit)):1}}</span>
   <button type="button" :disabled="!limit||offset+limit>=sorted.length" @click="page++;resetPosition()">{{l('Next','Sau')}}</button>
  </div>
  <dialog v-if="edit" ref="dialog" class="tt-grid-dialog" :aria-label="l('Edit ','Sửa ')+edit.label+' '+edit.id"
   @cancel.prevent="finish(false)">
   <label>{{edit.label}} · {{edit.id}}
    <input autofocus class="tt-editor" type="text" v-model="edit.draft"
     @keydown.enter="!$event.isComposing && finish(true)">
   </label>
   <div class="tt-tools">
    <button type="button" @click="finish(true)">{{l('Save','Lưu')}}</button>
    <button type="button" @click="finish(false)">{{l('Cancel','Hủy')}}</button>
   </div>
  </dialog>
 </section>
</template>
