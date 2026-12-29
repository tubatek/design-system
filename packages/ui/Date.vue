<script setup lang="ts">
import Input from './Input.vue'
defineProps<{label:string,error?:string,hint?:string}>()
const value=defineModel<string>({required:true})
</script>
<template>
 <Input type="date" v-model="value" :label="label" :error="error" :hint="hint"/>
</template>
