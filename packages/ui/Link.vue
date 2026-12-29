<script setup lang="ts">
import {computed} from 'vue'
const props=defineProps<{href:string,external?:boolean,externalLabel?:string}>()
const safe=computed(()=>{
  try{
    const url=new URL(props.href,'https://example.invalid/')
    return ['http:','https:','mailto:','tel:'].includes(url.protocol)?props.href:undefined
  }catch{return undefined}
})
</script>
<template>
 <a class="tt-link" :href="safe" :target="external?'_blank':undefined" :rel="external?'noopener noreferrer':undefined">
  <slot/><template v-if="external"> <span aria-hidden="true">↗</span><span class="tt-sr"> ({{externalLabel||'opens in a new tab'}})</span></template>
 </a>
</template>
