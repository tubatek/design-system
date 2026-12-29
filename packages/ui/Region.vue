<script setup lang="ts">
import {onErrorCaptured,ref} from 'vue'
defineProps<{locale?:'en'|'vi'}>()
const emit=defineEmits<{retry:[]}>()
const failed=ref(false)
onErrorCaptured(()=>{
 failed.value=true
 return false
})
function retry(){
 emit('retry')
 failed.value=false
}
</script>
<template>
 <div v-if="failed" class="tt-region-error" role="alert">
  <p>{{locale==='vi'?'Không tải được nội dung.':'Content unavailable.'}}</p>
  <button class="tt-button" type="button" @click="retry">{{locale==='vi'?'Thử lại':'Retry'}}</button>
 </div>
 <slot v-else/>
</template>
