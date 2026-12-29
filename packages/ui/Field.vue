<script setup lang="ts">
import {useId} from 'vue'
defineProps<{label:string,error?:string,hint?:string}>()
const id='tt-field-'+useId()
</script>
<template>
 <div class="tt-field">
  <label :for="id">{{label}}</label>
  <slot :control="{id,'aria-invalid':!!error,'aria-describedby':error||hint?id+'-note':undefined}"/>
  <small v-if="error||hint" :id="id+'-note'" :class="{'tt-error':error}">{{error||hint}}</small>
 </div>
</template>
