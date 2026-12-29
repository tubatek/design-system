<script setup lang="ts">
import {computed,ref,watch} from 'vue'
import {TtApproval,TtBadge,TtButton,TtDetailPage,TtDocument,TtInput,TtListState,TtMoney,TtWizard,
 documentTotals,fold,parseMoney,type DocumentLine} from '../../packages/ui'
import {lang as l,vi} from './data'
const props=defineProps<{route:string}>()
type Invoice={id:string;customer:string;lines:DocumentLine[];approved:boolean}
const records=ref<Invoice[]>([
 {id:'INV-001',customer:'An Bình',approved:false,lines:[{label:'ERP',quantity:2,unitPrice:1500000},{label:'API',quantity:1,unitPrice:200000}]},
 {id:'INV-002',customer:'Minh Phát',approved:true,lines:[{label:'Cloud',quantity:12,unitPrice:155000}]},
 {id:'INV-003',customer:'Đông Hải',approved:false,lines:[{label:'UX',quantity:4,unitPrice:850000},{label:'UI',quantity:3,unitPrice:400000},{label:'Demo',quantity:1,unitPrice:0}]}
])
const locale=computed(()=>vi.value?'vi':'en')
const money=(n:number)=>n.toLocaleString(vi.value?'vi-VN':'en-US')+' ₫'
const state=ref<'loading'|'empty'|'error'|'ready'>('ready')
const query=ref('')
const results=computed(()=>records.value.filter(r=>fold(r.customer+' '+r.id).includes(fold(query.value.trim()))))
const current=computed(()=>records.value.find(r=>r.id===props.route))
const status=(row:Invoice)=>row.approved?l('Approved','Đã duyệt'):l('Pending','Chờ duyệt')
function locationNew(){location.hash='business?view=new'}
function list(){location.hash='business'}
function approve(id:string){
 if(current.value?.id===id)current.value.approved=true
}
const step=ref(0)
const blank=()=>({customer:'',label:'',quantity:'1',price:''})
const draft=ref(blank())
const line=computed(()=>{
 const d=draft.value
 const price=parseMoney(d.price,'VND')
 const quantity=Number(d.quantity)
 if(!d.label.trim()||!/^\d+$/.test(d.quantity)||quantity<1||price===null||!Number.isSafeInteger(quantity*Number(price))||!Number.isSafeInteger(quantity))return null
 return {label:d.label.trim(),quantity,unitPrice:Number(price)}
})
function clear(){
 step.value=0
 draft.value=blank()
}
let submitted=false
watch(()=>props.route,()=>{submitted=false})
function create(){
 if(submitted||step.value!==2||!line.value||!draft.value.customer.trim())return
 submitted=true
 const id='INV-'+String(records.value.length+1).padStart(3,'0')
 records.value.unshift({id,customer:draft.value.customer.trim(),approved:false,lines:[line.value]})
 clear()
 query.value=''
 state.value='ready'
 location.replace('#business?view='+id)
}
</script>
<template>
 <section class="sales panel">
  <template v-if="route==='home'">
   <div class="tt-pattern-bar">
    <h2>{{l('Sales invoices','Hóa đơn bán hàng')}}</h2>
    <TtButton @click="locationNew">{{l('New invoice','Tạo hóa đơn')}}</TtButton>
   </div>
   <div class="filters">
    <TtInput v-model="query" type="text" :label="l('Customer or invoice','Khách hàng hoặc mã hóa đơn')" :placeholder="l('Search…','Tìm kiếm…')"/>
    <label>{{l('List state','Trạng thái danh sách')}}
     <select v-model="state">
      <option value="ready">{{l('Ready','Có dữ liệu')}}</option>
      <option value="loading">{{l('Loading','Đang tải')}}</option>
      <option value="empty">{{l('Empty','Trống')}}</option>
      <option value="error">{{l('Error','Lỗi')}}</option>
     </select>
    </label>
   </div>
   <TtListState :locale="locale" :state="state==='ready'&&!results.length?'empty':state" @retry="state='ready'">
    <a v-for="r in results" :key="r.id" class="sale" :href="'#business?view='+r.id">
     <span><strong>{{r.customer}}</strong><small>{{r.id}}</small></span>
     <TtBadge :tone="r.approved?'success':'warning'" :label="status(r)"/>
     <b>{{money(documentTotals(r.lines).total)}}</b>
     <span aria-hidden="true">›</span>
    </a>
   </TtListState>
  </template>
  <template v-else-if="route==='new'">
   <div class="tt-pattern-bar">
    <TtButton variant="outline" @click="list">{{l('Back to invoices','Về danh sách')}}</TtButton>
    <TtButton variant="outline" @click="clear">{{l('Clear draft','Xóa nháp')}}</TtButton>
   </div>
   <TtWizard :steps="[l('Customer','Khách hàng'),l('Item','Hạng mục'),l('Review','Xem lại')]"
    :locale="locale" v-model:step="step" :finish-label="l('Create invoice','Lập hóa đơn')"
    :disabled="!draft.customer.trim()||(step>0&&!line)" @finish="create">
    <TtInput v-if="step===0" v-model="draft.customer" :label="l('Customer name','Tên khách hàng')" maxlength="100" autocomplete="off"/>
    <div v-else-if="step===1" class="items">
     <TtInput v-model="draft.label" :label="l('Description','Diễn giải')" maxlength="100"/>
     <TtInput v-model="draft.quantity" inputmode="numeric" :label="l('Quantity','Số lượng')" maxlength="16"/>
     <TtMoney v-model="draft.price" currency="VND" :label="l('Unit price','Đơn giá')" maxlength="16"/>
     <small v-if="!line">{{l('Enter an item, a positive whole quantity and a whole VND price within the supported range.','Nhập hạng mục, số lượng nguyên dương và đơn giá VND nguyên trong giới hạn hỗ trợ.')}}</small>
    </div>
    <TtDocument v-else-if="line" :locale="locale" :title="draft.customer" :lines="[line]"/>
   </TtWizard>
  </template>
  <TtDetailPage v-else-if="current" :title="current.id" :back-label="l('Back to invoices','Về danh sách')" @back="list">
   <template #actions>
    <TtBadge :tone="current.approved?'success':'warning'" :label="status(current)"/>
    <TtApproval v-if="!current.approved" :key="current.id" :record-id="current.id" :locale="locale" @approve="approve"/>
   </template>
   <TtDocument :locale="locale" :title="current.customer" :lines="current.lines"/>
  </TtDetailPage>
  <TtButton v-else @click="list">{{l('Record unavailable · Back to invoices','Không có chứng từ · Về danh sách')}}</TtButton>
 </section>
 <p class="notice">{{l('Offline demo after loading. Use fictional data. Leaving Business patterns or reloading clears changes.','Dùng được ngoại tuyến sau khi tải. Chỉ nhập dữ liệu giả. Rời trang mẫu nghiệp vụ hoặc tải lại sẽ xóa thay đổi.')}}</p>
</template>
<style scoped>
.sales{padding:clamp(14px,3vw,32px);overflow-wrap:anywhere}
.filters,.items{display:grid;gap:16px;grid-template-columns:2fr 1fr;margin:24px 0}
.items{grid-template-columns:2fr 1fr 1fr}
.items small{grid-column:1/-1}
.filters label{display:grid;gap:7px;font:var(--tt-type-label);min-width:0}
.filters select{color:var(--tt-ink);background:var(--tt-surface);border-radius:8px;border:1px solid var(--tt-secondary);width:100%;min-height:44px;padding:8px}
.sale{display:grid;grid-template-columns:1fr auto minmax(140px,auto) 16px;gap:20px;align-items:center;padding:18px 10px;border-top:1px solid var(--tt-line)}
.sale:hover{background:var(--tt-subtle)}
.sale strong,.sale>span:last-child{color:var(--tt-link)}
.sale b{font-variant-numeric:tabular-nums;text-align:right}
.sale small{display:block;margin-top:6px}
.notice,.sale small,.items small{font-size:14px;color:var(--tt-secondary);line-height:1.6}
@media(max-width:720px){
 .filters,.items,.sale{grid-template-columns:minmax(0,1fr)}
 .sale{gap:8px;justify-items:start}
 .sale>span:last-child{display:none}
}
</style>
