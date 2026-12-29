<script setup lang="ts">
import {computed} from 'vue'
import {documentTotals,type DocumentLine} from './document'
const props=defineProps<{lines:readonly DocumentLine[],title:string,locale?:'en'|'vi',formatAmount?:(n:number)=>string}>()
const totals=computed(()=>documentTotals(props.lines))
const money=(n:number)=>props.formatAmount?.(n)??(n.toLocaleString(props.locale==='vi'?'vi-VN':'en-US')+' ₫')
const l=(en:string,vi:string)=>props.locale==='vi'?vi:en
</script>
<template>
 <div class="tt-doc-shell">
 <div class="tt-document" role="region" tabindex="0" :aria-label="title">
  <table>
   <caption>{{title}}</caption>
   <thead><tr>
    <th scope="col">{{l('Item','Hạng mục')}}</th><th scope="col">{{l('Qty','SL')}}</th>
    <th scope="col">{{l('Unit price','Đơn giá')}}</th><th scope="col">{{l('Amount','Thành tiền')}}</th>
   </tr></thead>
   <tbody><tr v-for="(line,i) in lines" :key="i">
    <th scope="row">{{line.label}}</th><td :data-label="l('Qty','SL')">{{line.quantity}}</td>
    <td :data-label="l('Unit price','Đơn giá')">{{money(line.unitPrice)}}</td><td :data-label="l('Amount','Thành tiền')">{{money(totals.amounts[i])}}</td>
   </tr></tbody>
   <tfoot><tr><th colspan="3" scope="row">{{l('Total','Tổng cộng')}}</th><td>{{money(totals.total)}}</td></tr></tfoot>
  </table>
 </div>
 </div>
</template>
