<script setup lang="ts">
import {computed,ref} from 'vue'
import {TtLocale,TtButton,TtInput} from '../../packages/ui'
import {lang as l,vi} from './data'
import {ArrowRight} from '../../packages/icons/symbols'
const rtl=defineModel<boolean>('rtl',{required:true})
const extended=ref(false)
const selected=ref<'auto'|'ar'|'vi'|'en'>('auto')
const code=computed(()=>selected.value==='auto'?(vi.value?'vi':'en'):selected.value)
const messages={
 en:{title:'Invoice review',name:'Customer',cancel:'Reset',next:'Continue',long:'Continue to review the payment details for this invoice',notice:'Review ready',date:'Due date',amount:'Total'},
 vi:{title:'Kiểm tra hóa đơn',name:'Khách hàng',cancel:'Đặt lại',next:'Tiếp tục',long:'Tiếp tục kiểm tra thông tin thanh toán của hóa đơn này',notice:'Sẵn sàng kiểm tra',date:'Hạn thanh toán',amount:'Tổng cộng'},
 ar:{title:'مراجعة الفاتورة',name:'العميل',cancel:'إعادة ضبط',next:'متابعة',long:'متابعة مراجعة تفاصيل الدفع الخاصة بهذه الفاتورة',notice:'جاهز للمراجعة',date:'تاريخ الاستحقاق',amount:'الإجمالي'}
}
const t=computed(()=>messages[code.value])
const name=ref(''),done=ref(false)
</script>
<template>
 <section class="access">
  <div class="settings panel">
   <h2>{{l('Display settings','Tùy chọn hiển thị')}}</h2>
   <label><input v-model="rtl" type="checkbox">{{l('Right-to-left layout','Bố cục từ phải sang trái')}} (RTL)</label>
   <label><input v-model="extended" type="checkbox">{{l('Long labels','Nhãn dài')}}</label>
   <label>{{l('Example language','Ngôn ngữ mẫu')}}
    <select v-model="selected">
     <option value="auto">{{l('Follow Lab','Theo Lab')}}</option>
     <option value="en" lang="en">English</option><option value="vi" lang="vi">Tiếng Việt</option><option value="ar" lang="ar">العربية</option>
    </select>
   </label>
   <p>{{l('The example can use its own language and direction. Use Tab and Shift + Tab to check focus.','Mẫu có thể dùng ngôn ngữ và hướng chữ riêng. Dùng Tab và Shift + Tab để kiểm tra tiêu điểm.')}}</p>
  </div>
  <TtLocale class="panel example" :lang="code" :dir="selected==='auto'&&rtl?'rtl':undefined" v-slot="{dir,format}">
   <div class="title"><h2>{{t.title}}</h2><bdi>INV-007</bdi></div>
   <div class="facts"><div>{{t.date}}<strong>{{format.date('2026-12-31')}}</strong></div>
    <div>{{t.amount}}<strong><bdi>{{format.number(1250000)}} ₫</bdi></strong></div></div>
   <TtInput :label="t.name" dir="auto" v-model="name" autocomplete="off" @input="done=false"/>
   <div class="sample-actions">
    <TtButton variant="outline" @click="name='';done=false">{{t.cancel}}</TtButton>
    <TtButton @click="done=true">{{extended?t.long:t.next}} <ArrowRight class="tt-directional"/></TtButton>
   </div>
   <div role="status">{{done?t.notice:''}}</div>
   <code dir="ltr">lang="{{code}}" dir="{{dir}}"</code>
  </TtLocale>
 </section>
</template>
<style scoped>
.access{display:grid;grid-template-columns:minmax(240px,2fr) minmax(0,3fr);gap:20px}
.settings,.example{padding:clamp(16px,2.2vw,32px);display:grid;gap:20px;align-content:start;min-width:0;overflow-wrap:anywhere}
.settings label,.title,.facts,.sample-actions{display:flex;align-items:center;flex-wrap:wrap;gap:12px}
.settings label{min-height:32px}
.settings select{max-width:100%;border:1px solid var(--tt-secondary);background:var(--tt-surface);padding:8px;border-radius:8px}
.settings p,.facts,code{font-size:14px;color:var(--tt-secondary);line-height:1.6;margin:0}
.title,.facts{justify-content:space-between}
.title bdi{color:var(--tt-link);font-weight:600}
.facts{background:var(--tt-subtle);padding:16px;border-radius:10px}
.facts strong{display:block;color:var(--tt-ink);font-size:18px}
.sample-actions svg{vertical-align:middle}
[role=status]{color:var(--tt-success)}
@media(max-width:960px){.access{grid-template-columns:minmax(0,1fr)}}
</style>
