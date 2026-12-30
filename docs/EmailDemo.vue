<script setup>
import {ref} from 'vue'
import {TtInput,TtButton,TtToast} from '@tubatek/ui'
import '@tubatek/ui/style.css'
const email=ref(''),error=ref(''),message=ref(''),saved=ref('')
function save(){
 const value=email.value.trim()
 error.value=/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value)?'':'Enter a valid email address'
 if(!error.value)saved.value=value
 message.value=error.value?'':'Saved for this session'
}
</script>
<template>
 <form lang="en" @submit.prevent="save" novalidate>
  <TtInput label="Email" v-model="email" type="email" autocomplete="email" :error="error"
   @update:model-value="error='';message=''"/>
  <TtButton @click="save">Save</TtButton>
  <TtToast :message="message" close-label="Close" @dismiss="message=''"/>
 </form>
</template>
<style scoped>
form{display:grid;gap:var(--tt-space-3);color:var(--tt-ink)}
</style>
