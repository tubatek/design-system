<script setup lang="ts">
import {computed,shallowReactive,ref} from 'vue'
import {TtDataGrid,TtBadge,fold,type GridRow,type GridChange} from '../../packages/ui'
import {lang as l,vi} from './data'
const customers=['An Bình','Minh Phát','Đông Hải','Sông Hồng','Đại Nam','Vạn An','Trường Sơn']
const rows=shallowReactive<GridRow[]>(Array.from({length:10000},(_,i)=>({
 id:'INV-'+String(i+1).padStart(5,'0'),customer:customers[i%7],
 amount:((i*37)%180+12)*100000,status:['Pending','Paid','Paid','Overdue'][i%4],
 note:i%5===0?'Q'+(i%4+1):null
})))
const columns=computed(()=>[
 {key:'id',label:l('Invoice','Hóa đơn'),width:120},
 {key:'customer',label:l('Customer','Khách hàng'),width:146},
 {key:'amount',label:l('Amount (VND)','Giá trị (VND)'),numeric:true,width:158},
 {key:'status',label:l('Status','Trạng thái'),width:134},
 {key:'note',label:l('Note','Ghi chú'),editable:true,width:130}
])
const selected=ref<string[]>([])
const status=(value:unknown)=>value==='Paid'?l('Paid','Đã thu'):value==='Pending'?l('Pending','Chờ thu'):l('Overdue','Quá hạn')
async function search(q:string){
 const term=fold(q)
 // Simulate a slower response to a broad query, even after cancellation.
 await new Promise(resolve=>setTimeout(resolve,q.length<3?400:40))
 return rows.filter(r=>[r.id,r.customer,r.amount,status(r.status),r.note].some(x=>fold(String(x??'')).includes(term))).map(r=>r.id)
}
function update({id,key,value}:GridChange){
 const index=rows.findIndex(r=>r.id===id)
 if(index>=0&&key==='note')rows[index]={...rows[index],note:value}
}
</script>
<template>
 <section class="sheet panel">
  <h2>{{l('Invoice register','Danh sách hóa đơn')}}</h2>
  <p>{{l('10,000 simulated invoices. Double-click a note or press F2 to edit. Enter saves, Esc cancels.','10.000 hóa đơn giả lập. Nhấp đúp vào ghi chú hoặc nhấn F2 để sửa. Enter lưu, Esc hủy.')}}</p>
  <TtDataGrid :rows="rows" :columns="columns" :label="l('Invoices','Hóa đơn')" :locale="vi?'vi':'en'"
   :search="search" v-model:selected="selected" @edit="update">
   <template #cell="{column,value}">
    <TtBadge v-if="column.key==='status'" :tone="value==='Paid'?'success':value==='Pending'?'warning':'danger'" :label="status(value)"/>
    <template v-else-if="column.numeric">{{Number(value).toLocaleString(vi?'vi-VN':'en-US')}}</template>
    <template v-else>{{value||'—'}}</template>
   </template>
  </TtDataGrid>
 </section>
</template>
<style scoped>
.sheet{padding:clamp(12px,2vw,26px);min-width:0}
.sheet p{color:var(--tt-secondary);font-size:14px;line-height:1.6;margin:8px 0 20px}
</style>
