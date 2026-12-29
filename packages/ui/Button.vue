<script setup lang="ts">
const props=defineProps<{loading?:boolean,disabled?:boolean,variant?:'primary'|'outline'|'danger'}>()
const emit=defineEmits<{click:[event:MouseEvent]}>()
function activate(e:MouseEvent){
  if(!props.loading && !props.disabled)emit('click',e)
}
</script>
<template>
 <button type="button" class="tt-button" :data-variant="variant||'primary'"
  :disabled="disabled||loading" :aria-busy="!!loading" @click="activate">
  <span v-if="loading" aria-hidden="true">…</span><slot/>
 </button>
</template>
