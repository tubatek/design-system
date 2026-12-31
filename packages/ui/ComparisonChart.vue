<script setup lang="ts">
import {computed,onMounted,onBeforeUnmount,ref} from 'vue'
import {chartGeometry,type ChartDatum} from './analytics'
const props=defineProps<{
 title:string;data:readonly ChartDatum[];currentLabel:string;previousLabel:string
 unit:string;locale?:'vi'|'en';formatValue?:(value:number)=>string
}>()
const width=ref(640),host=ref<HTMLElement>()
let observer:ResizeObserver|undefined
let frame:number|undefined
onMounted(()=>{
 observer=new ResizeObserver(([entry])=>{
  // Resizing the SVG can change its host's height during observer delivery.
  const next=Math.floor(entry.contentRect.width)
  if(frame!==undefined)cancelAnimationFrame(frame)
  frame=undefined
  if(next===width.value)return
  frame=requestAnimationFrame(()=>{
   frame=undefined
   width.value=next
  })
 })
 observer.observe(host.value!)
})
onBeforeUnmount(()=>{
 observer?.disconnect()
 if(frame!==undefined)cancelAnimationFrame(frame)
})
const size=computed(()=>Math.max(244,width.value,76+props.data.length*14))
const compact=computed(()=>(size.value-76)/Math.max(props.data.length,1)<35)
const plot=computed(()=>chartGeometry(props.data,size.value))
const l=(en:string,vi:string)=>props.locale==='vi'?vi:en
const display=(n:number|null)=>n===null?l('No data','Thiếu dữ liệu'):props.formatValue?.(n)??n.toLocaleString(props.locale)
</script>
<template>
 <figure class="tt-chart">
  <figcaption>{{title}} · {{unit}}</figcaption>
  <div class="tt-key">
   <span><i></i>{{currentLabel}}</span><span><i></i>{{previousLabel}}</span>
  </div>
  <div class="tt-plot" ref="host">
   <svg role="img" :aria-label="title+' · '+unit" :viewBox="'0 0 '+size+' 238'" :style="{minWidth:size+'px'}">
    <g v-for="tick in plot.ticks" :key="tick.value">
     <line x1="60" :x2="size-12" :y1="tick.y" :y2="tick.y" :stroke="tick.value===0?'currentColor':'var(--tt-line)'"/>
     <text x="52" :y="tick.y+4" text-anchor="end">{{display(tick.value)}}</text>
    </g>
    <g v-for="(point,i) in plot.points" :key="i">
     <rect v-if="point.value!==null" :x="point.x-plot.barWidth/2" :y="point.barY" :width="plot.barWidth"
      :height="point.height" rx="4" fill="var(--tt-action)"><title>{{point.label}} · {{currentLabel}} · {{display(point.value)}}</title></rect>
     <text v-if="point.value===null||point.value===0" :x="point.x" :y="plot.baseline-8" text-anchor="middle">{{point.value===null?'—':'0'}}</text>
     <text v-if="!compact||i%2===1" :x="point.x" y="224" text-anchor="middle">{{point.label}}</text>
    </g>
    <path v-if="plot.path" :d="plot.path" fill="none" stroke="var(--tt-success)" stroke-width="3" stroke-linejoin="round"/>
    <template v-for="(point,i) in plot.points" :key="i">
     <circle v-if="point.previousY!==null" :cx="point.x" :cy="point.previousY" r="4.5" fill="var(--tt-surface)" stroke="var(--tt-success)" stroke-width="3">
      <title>{{point.label}} · {{previousLabel}} · {{display(point.previous)}}</title>
     </circle>
    </template>
   </svg>
  </div>
  <details>
   <summary>{{l('Chart data','Dữ liệu biểu đồ')}}</summary>
   <table>
    <caption>{{title}} · {{unit}}</caption>
    <thead><tr><th scope="col">{{l('Period','Kỳ')}}</th><th scope="col">{{currentLabel}}</th><th scope="col">{{previousLabel}}</th></tr></thead>
    <tbody><tr v-for="(row,i) in data" :key="i"><th scope="row">{{row.label}}</th><td>{{display(row.value)}}</td><td>{{display(row.previous)}}</td></tr></tbody>
   </table>
  </details>
 </figure>
</template>
