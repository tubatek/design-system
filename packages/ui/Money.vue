<script setup lang="ts">
import Input from './Input.vue'
defineProps<{label:string,currency:'VND'|'USD',error?:string,hint?:string}>()
const value=defineModel<string>({required:true})
</script>
<template>
 <Input :label="label+' ('+currency+')'" :error="error" :hint="hint" v-model="value"
  :inputmode="currency==='USD'?'decimal':'numeric'" autocomplete="off"/>
</template>
