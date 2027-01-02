<script setup lang="ts">
import {computed,ref} from 'vue'
import {TtKpi,TtComparisonChart,TtButton,reportCsv,type CsvValue} from '../../packages/ui'
import {lang as l,vi} from './data'
import {Download} from '../../packages/icons/symbols'

const years=[2026,2025,2024,2023]
const year=ref(2026)
const metric=ref<'revenue'|'cost'|'profit'>('revenue')
const labels=computed(()=>({
 revenue:l('Revenue','Doanh thu'),cost:l('Expenses','Chi phí'),profit:l('Profit','Lợi nhuận')
}))
const keys=['revenue','cost','profit'] as const
const unit=computed(()=>l('million VND','triệu VND'))
const locale=computed(()=>vi.value?'vi':'en')
const fmt=(n:number)=>n.toLocaleString(vi.value?'vi-VN':'en-US')
const display=(n:number|null)=>n===null?l('No data','Thiếu dữ liệu'):fmt(n)
const months=[1,2,3,4,5,6,7,8,9,10,11,12]
function fixture(revenue:number[],cost:number[]){
 return revenue.map((value,i)=>({revenue:value,cost:cost[i],profit:value-cost[i]}))
}
const reports:Partial<Record<number,ReturnType<typeof fixture>>>={
 2026:fixture([42,58,54,76,64,92,78,96,83,114,103,132],[35,44,39,51,49,55,48,61,63,72,68,82]),
 2025:fixture([32,38,46,41,58,60,52,74,68,84,76,95],[35,38,32,44,41,39,48,53,51,59,52,60]),
 2024:fixture([0,18,22,30,28,44,38,46,40,55,49,60],[0,20,20,30,28,44,38,46,40,55,49,60])
}
function total(y:number,k:typeof metric.value){
 return reports[y]?.reduce((sum,r)=>sum+r[k],0)??null
}
const points=computed(()=>months.map((month,i)=>({
 label:(vi.value?'T':'M')+month,
 value:reports[year.value]?.[i]?.[metric.value]??null,
 previous:reports[year.value-1]?.[i]?.[metric.value]??null
})))
const rows=computed(()=>reports[year.value]?.map((r,i)=>({
 id:year.value+'-'+String(i+1).padStart(2,'0'),value:r[metric.value]
}))??[])
const sum=computed(()=>rows.value.reduce((s,r)=>s+r.value,0))
const selected=computed(()=>labels.value[metric.value])
function download(){
 const data:CsvValue[][]=[
  [l('Month','Tháng'),selected.value+' ('+unit.value+')'],
  ...rows.value.map(r=>[r.id,r.value]),
  [l('Total','Tổng cộng'),sum.value]
 ]
 const url=URL.createObjectURL(new Blob([reportCsv(data)],{type:'text/csv;charset=utf-8'}))
 const link=document.createElement('a')
 link.download='tubatek-'+metric.value+'-'+year.value+'.csv'
 link.href=url
 link.click()
 setTimeout(()=>URL.revokeObjectURL(url),30000)
}
function print(){window.print()}
</script>
<template>
 <section class="report">
  <div class="report-tools">
   <div><h2>{{l('Operating results','Kết quả kinh doanh')}} · {{year}}</h2>
    <small>{{l('Simulated data','Dữ liệu giả lập')}} · {{unit}}</small></div>
   <select v-model="year" :aria-label="l('Reporting year','Năm báo cáo')">
    <option v-for="y in years" :value="y" :key="y">{{y}}</option>
   </select>
   <TtButton variant="outline" :disabled="!rows.length" @click="download"><Download/> CSV</TtButton>
   <TtButton @click="print">{{l('Print A4','In A4')}}</TtButton>
  </div>
  <div class="metrics">
   <TtKpi v-for="k in keys" :key="k" :label="labels[k]" :value="total(year,k)" :previous="total(year-1,k)"
    :period="l('vs ','so với ')+(year-1)" :format-value="fmt" :locale="locale" :selected="metric===k" @select="metric=k"/>
  </div>
  <div class="panel chart-panel">
   <TtComparisonChart :data="points" :title="selected" :unit="unit" :current-label="String(year)"
    :previous-label="String(year-1)" :locale="locale" :format-value="fmt"/>
  </div>
  <div class="panel ledger" aria-live="polite">
   <table>
    <caption>{{l('Monthly breakdown','Chi tiết theo tháng')}} · {{selected}} · {{year}}</caption>
    <thead><tr><th scope="col">{{l('Month','Tháng')}}</th><th scope="col">{{unit}}</th></tr></thead>
    <tbody><tr v-for="r in rows" :key="r.id"><th scope="row">{{r.id}}</th><td>{{display(r.value)}}</td></tr>
     <tr v-if="!rows.length"><td colspan="2">{{display(null)}}</td></tr>
    </tbody>
    <tfoot v-if="rows.length"><tr><th scope="row">{{l('Total','Tổng cộng')}}</th><td>{{fmt(sum)}}</td></tr></tfoot>
   </table>
  </div>
 </section>
</template>
<style scoped>
.report,.metrics{display:grid;gap:18px;grid-template-columns:minmax(0,1fr)}
.metrics{grid-template-columns:repeat(3,minmax(0,1fr))}
.report-tools{display:flex;flex-wrap:wrap;align-items:center;gap:10px}
.report-tools div{margin-inline-end:auto}
.report-tools small{color:var(--tt-secondary);display:block;margin-top:6px}
.report-tools select{padding:0 12px;min-height:44px;border:1px solid var(--tt-secondary);border-radius:8px;background:var(--tt-surface)}
.report-tools svg{vertical-align:middle;margin-inline-end:4px}
.chart-panel,.ledger{min-width:0;padding:clamp(12px,2vw,24px)}
.ledger table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}
.ledger caption{text-align:start;font-size:17px;font-weight:650;padding-bottom:16px}
.ledger th{text-align:start;font-weight:500}
.ledger :is(th,td){padding:10px;border-bottom:1px solid var(--tt-line)}
.ledger :is(th,td):last-child{text-align:end}
.ledger :is(thead,tfoot){background:var(--tt-subtle)}
.ledger tfoot{font-weight:700}
@media screen and (max-width:760px){.metrics{grid-template-columns:minmax(0,1fr);gap:10px}}
</style>
<style>
@media print{
 @page{size:A4 portrait;margin:13mm}
 html:has(.report){color-scheme:light;--tt-ink:#101020;--tt-surface:white;--tt-canvas:white;--tt-secondary:#343446;--tt-link:var(--tt-color-ocean-800);--tt-action:var(--tt-color-ocean-600);--tt-success:#045d51;--tt-selected:var(--tt-color-ocean-50);--tt-line:#bbb;--tt-subtle:#fafafa}
 body:has(.report){print-color-adjust:exact}
 body:has(.report) :is(.rail,.bar,.pagehead,.skip,.report-tools select,.report-tools button,.tt-chart details){display:none!important}
 body:has(.report) .body{margin:0}
 body:has(.report) main{padding:0}
 .report .tt-chart svg{min-width:0!important;width:100%;max-height:55mm}
 .report :is(.tt-kpi,.panel){padding:9px;box-shadow:none;break-inside:avoid}
 .report .tt-kpi strong{font-size:21px}
 .report .ledger table :is(th,td){padding:3px 6px;font-size:12px;line-height:16px}
 .report .ledger thead{display:table-header-group}
 .report .metrics{gap:8px}
}
</style>
