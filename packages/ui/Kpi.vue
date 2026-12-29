<script setup lang="ts">
import {computed} from 'vue'
import {compareMetric,type MetricValue} from './analytics'
const props=defineProps<{
 label:string;value:MetricValue;previous:MetricValue;period:string;selected:boolean
 locale?:'en'|'vi';formatValue:(n:number)=>string
}>()
defineEmits<{select:[]}>()
const change=computed(()=>compareMetric(props.value,props.previous))
const missing=computed(()=>props.locale==='vi'?'Thiếu dữ liệu':'No data')
const percent=computed(()=>change.value===null?'':new Intl.NumberFormat(props.locale==='vi'?'vi-VN':'en-US',
 {signDisplay:'exceptZero',maximumFractionDigits:1}).format(change.value)+'%')
</script>
<template>
 <button class="tt-kpi" type="button" :aria-pressed="selected" @click="$emit('select')">
  <span>{{label}}</span>
  <strong>{{value===null?missing:formatValue(value)}}</strong>
  <span><b v-if="change!==null">{{percent}}</b>
   <b v-else-if="previous===0&&value!==null">{{locale==='vi'?'Kỳ trước bằng 0':'Zero baseline'}}</b>
   <b v-else>{{missing}}</b> · {{period}}</span>
 </button>
</template>
