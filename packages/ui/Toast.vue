<script setup lang="ts">
import {ref,onMounted,watch,nextTick} from 'vue'
const props=defineProps<{message:string,closeLabel?:string}>()
const emit=defineEmits<{dismiss:[]}>()
const text=ref('')
onMounted(async()=>{await nextTick();text.value=props.message})
watch(()=>props.message,value=>text.value=value)
</script>
<template>
 <div class="tt-toast" :class="{'tt-sr':!text}">
  <span role="status" aria-atomic="true">{{text}}</span>
  <button v-if="text" type="button" class="tt-dismiss" :aria-label="closeLabel||'Dismiss'" @click="emit('dismiss')">×</button>
 </div>
</template>
