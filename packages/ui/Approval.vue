<script setup lang="ts">
import {ref,watch} from 'vue'
import Dialog from './Dialog.vue'
import Button from './Button.vue'
const props=defineProps<{recordId:string,locale?:'en'|'vi',disabled?:boolean}>()
const emit=defineEmits<{approve:[id:string]}>()
const open=ref(false)
const l=(en:string,vi:string)=>props.locale==='vi'?vi:en
watch(()=>[props.recordId,props.disabled],()=>{open.value=false})
function confirm(){
 if(!open.value||props.disabled)return
 open.value=false
 emit('approve',props.recordId)
}
</script>
<template>
 <Button :disabled="disabled" @click="open=true">{{l('Approve','Phê duyệt')}}</Button>
 <Dialog v-model:open="open" :title="l('Confirm approval','Xác nhận phê duyệt')" :close-label="l('Close','Đóng')">
  <p>{{l('Approve record','Phê duyệt chứng từ')}} {{recordId}}?</p>
  <slot/>
  <div class="tt-pattern-bar">
   <Button variant="outline" @click="open=false">{{l('Cancel','Hủy')}}</Button>
   <Button :disabled="disabled" @click="confirm">{{l('Confirm','Xác nhận')}}</Button>
  </div>
 </Dialog>
</template>
