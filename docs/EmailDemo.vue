<script setup>
import {ref} from 'vue'
import {TtInput,TtButton,TtToast} from '@tubatek/ui'
import '@tubatek/ui/style.css'
const email=ref(''),error=ref(''),message=ref(''),saved=ref('')
function save(){
 const value=email.value.trim()
 error.value=/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value)?'':'Kiểm tra lại email'
 if(!error.value)saved.value=value
 message.value=error.value?'':'Đã lưu trong phiên này'
}
</script>
<template>
 <form lang="vi" @submit.prevent="save" novalidate>
  <TtInput label="Email" v-model="email" type="email" autocomplete="email" :error="error"
   @update:model-value="error='';message=''"/>
  <TtButton @click="save">Lưu</TtButton>
  <TtToast :message="message" close-label="Đóng" @dismiss="message=''"/>
 </form>
</template>
<style scoped>
form{display:grid;gap:var(--tt-space-3);color:var(--tt-ink)}
</style>
