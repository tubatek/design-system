<script setup lang="ts">
import {computed} from 'vue'
import {localeDirection,localeFormat,type Direction} from './locale'
const props=defineProps<{lang:string,dir?:Direction}>()
const direction=computed(()=>props.dir??localeDirection(props.lang))
const format=computed(()=>localeFormat(props.lang))
</script>
<template>
 <div class="tt-locale" :lang="lang" :dir="direction">
  <slot :dir="direction" :format="format"/>
 </div>
</template>
