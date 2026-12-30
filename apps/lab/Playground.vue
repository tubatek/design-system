<script setup lang="ts">
import {computed,ref} from 'vue'
import {CodeXml,Copy,Plus,RotateCcw,ArrowRight,Check} from '../../packages/icons/symbols'
import {lang as l} from './data'
const emit=defineEmits<{copy:[text:string],notify:[message:string]}>()
const tabs=[['Buttons','Nút bấm'],['Inputs','Nhập liệu'],['Badges','Nhãn'],['Invoice','Hóa đơn']]
const tab=ref(0),code=ref(false),small=ref(false),disabled=ref(false),customer=ref(''),paid=ref(false)
const size=computed(()=>small.value?'2':'3')
const snippet=computed(()=>[
  '.primary {\n  font: var(--tt-type-label);\n  padding: var(--tt-space-'+size.value+') var(--tt-space-4);\n  background: var(--tt-action);\n  color: var(--tt-on-action);\n  border-radius: var(--tt-radius-md);\n}',
  'input { color: var(--tt-ink); background: var(--tt-surface); border: 1px solid var(--tt-secondary); }',
  '.success { color: var(--tt-success); background: var(--tt-success-bg); }',
  '.invoice { font: var(--tt-type-body); font-variant-numeric: tabular-nums; padding: var(--tt-space-4); }'
][tab.value])
const statuses=computed(()=>[l('Paid','Đã thu'),l('Pending','Chờ thu'),l('Overdue','Quá hạn')])
</script>
<template>
<div class="panel play">
 <div class="tabrow"><div class="tabs">
  <button v-for="(item,i) in tabs" :key="i" :aria-pressed="tab===i" @click="tab=i;code=false">{{l(item[0],item[1])}}</button>
 </div>
 <button class="codebtn" :aria-pressed="code" @click="code=!code"><CodeXml/>{{code?l('Preview','Xem thử'):l('View CSS','Xem CSS')}}</button></div>
 <div v-if="code" class="snippet"><pre>{{snippet}}</pre><button class="icon" :aria-label="l('Copy CSS','Sao chép CSS')" @click="emit('copy',snippet)"><Copy/></button></div>
 <div v-else class="sample" :class="{small}">
  <template v-if="tab===0">
   <button v-for="(text,i) in [l('Primary','Chính'),l('Secondary','Phụ'),l('Outline','Viền'),l('Ghost','Tối giản'),l('Destructive','Cảnh báo')]" :key="text"
    :disabled="disabled" class="btn" :class="['primary','soft','outline','ghost','danger'][i]" @click="emit('notify',text+' · '+l('Demo action','Thao tác thử'))">
    <Plus v-if="i===0"/>{{text}}<ArrowRight class="tt-directional" v-if="i===3"/></button>
  </template>
  <template v-if="tab===1"><label class="field">{{l('Customer','Khách hàng')}}<input v-model="customer" :disabled="disabled" maxlength="40" :placeholder="l('Customer name','Tên khách hàng')"></label>
  <button class="btn outline" :disabled="disabled" @click="customer=''"><RotateCcw/>{{l('Reset','Đặt lại')}}</button></template>
  <template v-if="tab===2"><span v-for="(s,i) in statuses" :key="s" class="badge" :class="['success','warning','error'][i]">{{s}}</span></template>
  <div v-if="tab===3" class="invoice panel"><div><strong>{{customer.trim()||l('Demo customer','Khách hàng mẫu')}}</strong><br>INV-001 · 2.400.000 ₫</div>
   <span class="badge" :class="paid?'success':'warning'">{{statuses[paid?0:1]}}</span>
   <button class="btn primary" :disabled="disabled" @click="paid=!paid"><component :is="paid?RotateCcw:Check"/>{{paid?l('Reset','Đặt lại'):l('Mark paid','Đã thu tiền')}}</button>
  </div>
 </div>
 <div class="controls" v-if="!code">
 <label><input type="checkbox" v-model="small">{{l('Compact','Thu gọn')}}</label>
 <label v-if="tab!==2"><input type="checkbox" v-model="disabled">{{l('Disabled','Vô hiệu hóa')}}</label>
 <span>{{l('Sandbox only','Chỉ thử nghiệm')}}</span></div>
</div>
</template>
