<script setup lang="ts">
import {ref,onUnmounted} from 'vue'
import {TtButton,TtLink,TtBadge,TtDialog,TtToast} from '../../packages/ui'
import '../../packages/ui/style.css'
import {lang as l} from './data'
const open=ref(false),busy=ref(false),saved=ref(0),message=ref('')
const notify=ref<HTMLButtonElement>()
let timer=0
function save(){
 if(busy.value)return
 busy.value=true
 timer=window.setTimeout(()=>{
   busy.value=false
   saved.value++
   message.value=l('Draft saved','Đã lưu nháp')+' · '+saved.value
 },900)
}
onUnmounted(()=>clearTimeout(timer))
function dismiss(){
 message.value=''
 notify.value?.focus()
}
</script>
<template>
 <section class="kit">
  <article class="panel">
   <code>01 / TtButton</code>
   <h2>{{l('Draft actions','Thao tác bản nháp')}}</h2>
   <div class="examples">
    <TtButton :loading="busy" @click="save">{{busy?l('Saving…','Đang lưu…'):l('Save draft','Lưu nháp')}}</TtButton>
    <TtButton variant="outline" disabled>{{l('Submit','Gửi')}}</TtButton>
    <TtButton variant="danger" @click="open=true">{{l('Discard','Bỏ nháp')}}</TtButton>
   </div>
  </article>
  <article class="panel">
   <code>02 / TtBadge</code>
   <h2>{{l('Invoice status','Trạng thái hóa đơn')}}</h2>
   <div class="examples">
    <TtBadge tone="info" :label="l('Draft','Nháp')"/>
    <TtBadge tone="warning" :label="l('Pending','Chờ thu')"/>
    <TtBadge tone="success" :label="l('Paid','Đã thu')"/>
    <TtBadge tone="danger" :label="l('Overdue','Quá hạn')"/>
   </div>
  </article>
  <article class="panel">
   <code>03 / TtDialog</code>
   <h2>{{l('Confirm an action','Xác nhận thao tác')}}</h2>
   <TtButton variant="outline" @click="open=true">{{l('Open dialog','Mở hộp thoại')}}</TtButton>
   <TtDialog v-model:open="open" :title="l('Discard draft?','Bỏ bản nháp?')" :close-label="l('Close','Đóng')">
    <p>{{l('Preview only. No invoice will be deleted.','Chỉ xem thử. Hóa đơn sẽ được giữ nguyên.')}}</p>
    <div class="examples">
     <TtButton variant="outline" @click="open=false">{{l('Cancel','Hủy')}}</TtButton>
     <TtButton variant="danger" @click="open=false;message=l('Draft discarded','Đã bỏ nháp')">{{l('Confirm','Xác nhận')}}</TtButton>
    </div>
   </TtDialog>
  </article>
  <article class="panel">
   <code>04 / TtLink</code>
   <h2>{{l('Navigation','Điều hướng')}}</h2>
   <div class="examples">
    <TtLink href="#tokens">{{l('Browse tokens','Xem token')}}</TtLink>
    <TtLink href="https://github.com/tubatek/design-system" external :external-label="l('opens in a new tab','mở trong thẻ mới')">GitHub</TtLink>
   </div>
  </article>
  <article class="panel feedback">
   <code>05 / TtToast</code>
   <h2>{{l('Feedback','Thông báo')}}</h2>
   <div class="examples">
    <button ref="notify" class="tt-button" data-variant="outline" @click="message=l('Invoice ready','Hóa đơn đã sẵn sàng')">{{l('Show toast','Hiện thông báo')}}</button>
    <TtToast :message="message" :close-label="l('Dismiss','Đóng thông báo')" @dismiss="dismiss"/>
   </div>
  </article>
 </section>
</template>
<style scoped>
.kit{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,360px),1fr));gap:18px}
.kit article{padding:clamp(16px,2vw,32px);min-width:0}
.kit code{color:var(--tt-link);font-size:13px}
.kit h2{margin:12px 0 22px;font-size:20px}
.examples{display:flex;flex-wrap:wrap;align-items:center;gap:12px}
.feedback{grid-column:1/-1}
</style>
