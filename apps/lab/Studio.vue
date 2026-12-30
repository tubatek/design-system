<script setup lang="ts">
import {ref,onMounted} from 'vue'
import {lang as l} from './data'
import Icon,{icons} from '../../packages/icons/Icon.vue'
import {createTheme,type Theme} from '../../packages/theme'
import '../../packages/layout/layout.css'

defineProps<{page:string}>()
const target=ref<HTMLElement>(),nested=ref<HTMLElement>()
const color=ref('#08776c'), dark=ref(false), compact=ref(false)
const config=():Theme=>({mode:dark.value?'dark':'light',density:compact.value?'compact':'comfortable',colors:{action:color.value}})
function apply(){createTheme(target.value!).apply(config())}
function reset(){
  createTheme(target.value!).reset()
  createTheme(nested.value!).reset()
}
function toggle(){
  const el=nested.value!
  const scope=createTheme(el)
  if(el.dataset.ttTheme)scope.reset()
  else scope.apply({mode:'dark',density:'compact',colors:{action:'#fbbf24'}})
}
onMounted(()=>{if(target.value)apply()})

</script>
<template>
 <section v-if="page==='icons'" class="catalog">
  <div class="panel glyph" v-for="(_,name) in icons" :key="name">
   <Icon :name="name" :label="name"/><code>{{name}}</code>
  </div>
 </section>
 <section v-else class="studio">
  <div class="options panel">
   <label v-if="page==='theme'"><input type="color" v-model="color" @input="apply">{{l('Accent','Màu nhấn')}}</label>
   <label><input type="checkbox" v-model="dark" @change="apply">{{l('Dark','Nền tối')}}</label>
   <label><input type="checkbox" v-model="compact" @change="apply">{{l('Compact','Thu gọn')}}</label>
   <button v-if="page==='theme'" class="btn outline" @click="toggle">{{l('Toggle nested theme','Đổi nền vùng con')}}</button>
   <button class="btn outline" @click="reset">{{l('Inherit','Kế thừa')}}</button>
   <button class="btn primary" @click="apply">{{l('Apply','Áp dụng')}}</button>
  </div>
  <div class="previews" :class="{dual:page==='theme'}">
   <div class="sampleScope panel" ref="target">
    <h2>{{page==='theme'?l('Workspace A','Không gian A'):l('Responsive grid','Lưới thích ứng')}}</h2>
    <div v-if="page==='layout'" class="tt-grid">
     <span v-for="n in 12" :key="n">{{n}}</span>
    </div>
    <div class="rowSample"><span>INV-001</span><span>2.400.000 ₫</span></div>
    <div class="sampleScope panel" ref="nested">
     <span>{{l('Invoice details','Chi tiết hóa đơn')}}</span>
     <span class="accent"><Icon name="Check"/>{{l('Approved','Đã duyệt')}}</span>
    </div>
   </div>
   <div v-if="page==='theme'" class="sampleScope panel sibling">
    <h2>{{l('Workspace B','Không gian B')}}</h2>
    <p>{{l('Uses the Lab theme independently.','Dùng giao diện riêng của Lab.')}}</p>
    <span class="accent"><Icon name="Check"/>{{l('Approved','Đã duyệt')}}</span>
   </div>
  </div>
 </section>
</template>
<style scoped>
.catalog,.previews,.studio,.sampleScope{display:grid;gap:16px;min-width:0}
.catalog{grid-template-columns:repeat(auto-fit,minmax(min(125px,100%),1fr))}
.glyph{display:grid;justify-items:center;gap:14px;padding:24px 8px}
.glyph svg{color:var(--tt-link);width:24px;height:24px}
.options,.options label,.accent,.rowSample{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.options{padding:16px;gap:20px}
.options input{accent-color:var(--tt-action)}
.dual{grid-template-columns:repeat(auto-fit,minmax(min(310px,100%),1fr))}
.sampleScope{background:var(--tt-surface);color:var(--tt-ink);padding:var(--tt-gutter,16px);align-content:start;border-color:var(--tt-line)}
.rowSample{justify-content:space-between;font-variant-numeric:tabular-nums}
.accent,.rowSample{min-height:var(--tt-control-height,44px)}
.accent{background:var(--tt-action);color:var(--tt-on-action);border-radius:8px;padding:0 12px;justify-self:start}
.tt-grid span{background:var(--tt-selected);color:var(--tt-link);text-align:center;padding:16px 0;border-radius:6px}
</style>
