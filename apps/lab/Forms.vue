<script setup lang="ts">
import {computed,reactive,ref,nextTick,watch,onUnmounted} from 'vue'
import {TtInput,TtDate,TtMoney,TtField,TtSelect,TtButton,TtBadge,latestValidation,parseMoney} from '../../packages/ui'
import {lang as l} from './data'
const form=ref<HTMLFormElement>()
const empty=()=>({name:'',email:'',city:'',date:'',amount:'',currency:'VND' as 'USD'|'VND'})
const draft=reactive(empty())
const cities=['Hà Nội','Đà Nẵng','Đà Lạt','Hồ Chí Minh','Cần Thơ'].map(label=>({value:label,label}))
const submitted=ref(false),duplicate=ref(false),busy=ref(false),done=ref(false)
const check=latestValidation<boolean>()
const amount=computed(()=>parseMoney(draft.amount,draft.currency))
const errors=computed(()=>{
 const required=l('Required','Vui lòng nhập thông tin')
 return {
  name:draft.name.trim()?'':required,
  email:! /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())?l('Enter a valid email','Email chưa hợp lệ'):
   duplicate.value?l('Email already in use','Email đã được sử dụng'):'',
  city:draft.city?'':required,
  date:draft.date?'':required,
  amount:amount.value!==null?'':draft.currency==='VND'?l('Enter whole đồng','Nhập số đồng nguyên'):l('Use at most two decimal places','Tối đa hai chữ số thập phân')
 }
})
function cancel(){
 check.cancel()
 busy.value=false
 done.value=false
}
watch(draft,cancel,{flush:'sync'})
watch(()=>draft.email,()=>{duplicate.value=false},{flush:'sync'})
onUnmounted(cancel)
async function focusError(){
 await nextTick()
 form.value?.querySelector<HTMLElement>('[aria-invalid=true]')?.focus()
}
async function submit(){
 if(busy.value)return
 submitted.value=true
 if(Object.values(errors.value).some(Boolean))return focusError()
 const email=draft.email.toLowerCase().trim()
 busy.value=true
 const reply=await check.run(()=>new Promise<boolean>(resolve=>{
  window.setTimeout(()=>resolve(email==='used@example.com'),email==='used@example.com'?800:120)
 }))
 if(!reply)return
 busy.value=false
 duplicate.value=reply.result
 if(duplicate.value)return focusError()
 done.value=true
}
function reset(){
 cancel()
 submitted.value=false
 Object.assign(draft,empty())
}
</script>
<template>
 <div class="form-layout">
  <form ref="form" class="panel draft" novalidate @submit.prevent="submit">
   <h2>{{l('New customer','Khách hàng mới')}}</h2>
   <TtInput :label="l('Customer name','Tên khách hàng')" v-model="draft.name" :error="submitted?errors.name:''" autocomplete="organization" required/>
   <TtInput label="Email" type="email" v-model="draft.email" :error="submitted?errors.email:''" autocomplete="email" required
    :hint="l('Try used@example.com to simulate a duplicate.','Thử used@example.com để mô phỏng email trùng.')"/>
   <div class="pair">
    <TtSelect v-model="draft.city" required :label="l('City','Thành phố')" :options="cities" :empty-label="l('No matches','Không tìm thấy')" :error="submitted?errors.city:''"/>
    <TtDate :label="l('Start date','Ngày bắt đầu')" v-model="draft.date" required :error="submitted?errors.date:''"/>
   </div>
   <div class="pair">
    <TtField :label="l('Currency','Tiền tệ')" v-slot="{control}">
     <select v-model="draft.currency" v-bind="control"><option>VND</option><option>USD</option></select>
    </TtField>
    <TtMoney v-model="draft.amount" required :currency="draft.currency" :label="l('Credit limit','Hạn mức')" :error="submitted?errors.amount:''"/>
   </div>
   <div class="buttons">
    <TtButton type="submit" :loading="busy">{{l('Validate','Kiểm tra')}}</TtButton>
    <TtButton variant="outline" @click="reset">{{l('Reset','Đặt lại')}}</TtButton>
   </div>
  </form>
  <section class="panel summary">
   <h2>{{l('Review','Xem trước')}}</h2>
   <div role="status">
    <TtBadge :tone="done?'success':'info'" :label="done?l('Validated','Hợp lệ'):busy?l('Checking','Đang kiểm tra'):l('Draft','Bản nháp')"/>
   </div>
   <dl>
    <dt>{{l('City','Thành phố')}}</dt><dd>{{draft.city||'—'}}</dd>
    <dt>{{l('Start date','Ngày bắt đầu')}}</dt><dd>{{draft.date||'—'}}</dd>
    <dt>{{l('Credit limit','Hạn mức')}}</dt><dd>{{amount===null?'—':amount+' '+draft.currency}}</dd>
   </dl>
   <p>{{l('Local demo only. Use fictional details. No customer record is saved.','Chỉ dùng thông tin giả để thử trên máy. Biểu mẫu không lưu hồ sơ khách hàng.')}}</p>
  </section>
 </div>
</template>
<style scoped>
.form-layout,.draft,.pair,.summary{display:grid;gap:20px;align-items:start;min-width:0}
.form-layout{grid-template-columns:minmax(0,2fr) minmax(245px,1fr)}
.draft,.summary{padding:clamp(16px,2vw,30px)}
.pair{grid-template-columns:repeat(2,minmax(0,1fr))}
.buttons{display:flex;gap:12px;flex-wrap:wrap}
.summary{background:var(--tt-subtle);overflow-wrap:anywhere}
.summary dl,.summary p{margin:0}
.summary dt,.summary p{color:var(--tt-secondary);font-size:14px;line-height:1.6}
.summary dd{font-weight:600;margin:4px 0 16px;font-variant-numeric:tabular-nums}
@media(max-width:1040px){.form-layout{grid-template-columns:1fr}}
@media(max-width:570px){.pair{grid-template-columns:1fr}}
</style>
