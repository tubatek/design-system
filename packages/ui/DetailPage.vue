<script setup lang="ts">
import Button from './Button.vue'
defineProps<{title:string,backLabel:string}>()
defineEmits<{back:[]}>()
</script>
<template>
 <section class="tt-detail">
  <div class="tt-pattern-bar">
   <Button variant="outline" @click="$emit('back')"><span class="tt-directional" aria-hidden="true">← </span>{{backLabel}}</Button>
   <slot name="actions"/>
  </div>
  <h2>{{title}}</h2>
  <slot/>
 </section>
</template>
