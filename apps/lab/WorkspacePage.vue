<script setup lang="ts">
import {ref,computed} from 'vue'
import {TtBadge,TtToast,TtRegion,type ShellPage} from '../../packages/ui'
import {lang as l,vi} from './data'
import {ArrowUpRight} from '../../packages/icons/symbols'
const props=defineProps<{page:ShellPage,workspace:string,href:(id:string)=>string}>()
const selected=ref<string[]>([]),message=ref(''),broken=ref(false)
const records=computed(()=>{
 const north=props.workspace==='north'
 return (north?['An Bình','Minh Phát','Đông Hải']:['Sông Xanh','Gia Hưng','Nam Việt']).map((name,i)=>({
  name,id:(north?'N':'S')+'-00'+(i+1),amount:[3200000,1860000,4600000][i]*(north?1:2)
 }))
})
function money(amount:number){return amount.toLocaleString(vi.value?'vi-VN':'en-US')+' ₫'}
function Summary(){
 if(broken.value)throw Error('Internal demo failure')
 return money(records.value.reduce((sum,r)=>sum+r.amount,0))
}
function select(id:string){
 selected.value=selected.value.includes(id)?selected.value.filter(v=>v!==id):[...selected.value,id]
 message.value=selected.value.length+' '+l('selected','đã chọn')
}
</script>
<template>
 <h2>{{page.label}}</h2>
 <p v-if="page.id==='admin'">{{l('Workspace access settings','Thiết lập quyền của chi nhánh')}}</p>
 <p v-else-if="page.id==='detail'">{{records[0].id}} · {{records[0].name}} · {{money(records[0].amount)}}</p>
 <ul v-else-if="page.id==='clients'"><li v-for="r in records" :key="r.id">{{r.name}}</li></ul>
 <template v-else>
  <div class="balance">
   <TtRegion :locale="vi?'vi':'en'" @retry="broken=false">
    <div><small>{{l('Total invoiced','Tổng giá trị hóa đơn')}}</small><strong><Summary/></strong></div>
    <button type="button" @click="broken=true">{{l('Simulate error','Mô phỏng lỗi')}}</button>
   </TtRegion>
  </div>
  <div class="section-title">
   <h3>{{l('Recent invoices','Hóa đơn gần đây')}}</h3>
   <a :href="href('detail')">{{l('Open first invoice','Mở hóa đơn đầu')}} <ArrowUpRight/></a>
  </div>
  <label class="record" v-for="(r,i) in records" :key="r.id">
   <input type="checkbox" :aria-label="r.id" :checked="selected.includes(r.id)" @change="select(r.id)">
   <span>{{r.name}}<small>{{r.id}}</small></span>
   <TtBadge :tone="i?'success':'warning'" :label="i?l('Paid','Đã thu'):l('Pending','Chờ thu')"/>
   <b>{{money(r.amount)}}</b>
  </label>
  <TtToast :message="message" :close-label="l('Dismiss','Đóng thông báo')" @dismiss="message=''"/>
 </template>
</template>
<style scoped>
h2{font-size:22px;letter-spacing:-.04em;margin:18px 0}
.balance,.section-title,.record,.section-title a{display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap}
.balance{background:var(--tt-selected);color:var(--tt-link);padding:20px;border-radius:14px}
.balance strong{font-size:clamp(19px,2vw,26px);letter-spacing:-.04em}
.balance button,.section-title a{font-size:13px;color:var(--tt-link);font-weight:600;text-decoration:underline}
small{display:block;font-size:13px;margin:3px 0}
.section-title{margin:26px 0 12px}
.section-title a{gap:4px}
h3{font-size:16px;margin:0}
.record{display:grid;grid-template-columns:18px minmax(0,1fr) auto minmax(120px,auto);padding:12px 0;border-top:1px solid var(--tt-line);font-size:14px;cursor:pointer}
.record b{text-align:right;font-variant-numeric:tabular-nums}
.record small{color:var(--tt-secondary)}
.record input{accent-color:var(--tt-action);width:16px;height:16px;margin:0}
@media(max-width:760px){.record{grid-template-columns:16px 1fr}.record b,.record .tt-badge{grid-column:2;text-align:left;justify-self:start}}
</style>
