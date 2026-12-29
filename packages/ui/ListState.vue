<script setup lang="ts">
import Button from './Button.vue'
defineProps<{state:'loading'|'empty'|'error'|'ready',locale?:'en'|'vi'}>()
defineEmits<{retry:[]}>()
</script>
<template>
 <div v-if="state==='error'" class="tt-list-state" role="alert">
  <p>{{locale==='vi'?'Không tải được danh sách.':'Unable to load records.'}}</p>
  <Button variant="outline" @click="$emit('retry')">{{locale==='vi'?'Thử lại':'Retry'}}</Button>
 </div>
 <div v-else-if="state==='loading'" class="tt-list-state" role="status">{{locale==='vi'?'Đang tải…':'Loading…'}}</div>
 <div v-else-if="state==='empty'" class="tt-list-state" role="status">
  <slot name="empty">{{locale==='vi'?'Không có bản ghi':'No records'}}</slot>
 </div>
 <slot v-else/>
</template>
