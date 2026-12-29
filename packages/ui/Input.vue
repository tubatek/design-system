<script setup lang="ts">
import Field from './Field.vue'
defineOptions({inheritAttrs:false})
defineProps<{label:string,error?:string,hint?:string,type?:'text'|'date'|'email'|'tel'}>()
const value=defineModel<string>({required:true})
</script>
<template>
 <Field :label="label" :error="error" :hint="hint" v-slot="{control}">
  <input v-bind="{...$attrs,...control}" :type="type||'text'" v-model="value">
 </Field>
</template>
