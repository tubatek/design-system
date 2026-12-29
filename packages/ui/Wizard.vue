<script setup lang="ts">
import {ref,watch,nextTick} from 'vue'
import Button from './Button.vue'
const props=defineProps<{steps:readonly string[],locale?:'en'|'vi',finishLabel:string,disabled?:boolean}>()
const step=defineModel<number>('step',{required:true})
defineEmits<{finish:[]}>()
const heading=ref<HTMLElement>()
watch(step,()=>nextTick(()=>heading.value?.focus()))
</script>
<template>
 <section class="tt-wizard">
  <ol><li v-for="(label,i) in steps" :key="i" :aria-current="step===i?'step':undefined">{{i+1}} · {{label}}</li></ol>
  <h2 ref="heading" tabindex="-1">{{steps[step]}}</h2>
  <slot :step="step"/>
  <div class="tt-pattern-bar">
   <Button variant="outline" :disabled="step<=0" @click="step--">{{locale==='vi'?'Trước':'Previous'}}</Button>
   <Button v-if="step<steps.length-1" :disabled="disabled" @click="step++">{{locale==='vi'?'Tiếp':'Next'}}</Button>
   <Button v-else :disabled="disabled" @click="$emit('finish')">{{finishLabel}}</Button>
  </div>
 </section>
</template>
