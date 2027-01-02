<script setup lang="ts">
import {computed,ref} from 'vue'
import {TtAppShell,type ShellPage} from '../../packages/ui'
import {Home,FileText,Users,Settings} from '../../packages/icons/symbols'
import WorkspacePage from './WorkspacePage.vue'
import {lang as l,vi} from './data'
defineProps<{route:string}>()
const workspace=ref('north'),role=ref('viewer')
const workspaces=computed(()=>[{id:'north',label:l('North office','Chi nhánh Bắc')},{id:'south',label:l('South office','Chi nhánh Nam')}])
const pages=computed<ShellPage[]>(()=>[
 {id:'home',label:l('Overview','Tổng quan')},
 {id:'invoices',label:l('Invoices','Hóa đơn'),parent:'home'},
 {id:'detail',label:l('Invoice details','Chi tiết hóa đơn'),parent:'invoices',hidden:true},
 {id:'clients',label:l('Customers','Khách hàng'),parent:'home'},
 {id:'admin',label:l('Administration','Quản trị'),parent:'home',permission:'admin'}
])
const icons:Record<string,typeof Home>={home:Home,invoices:FileText,clients:Users,admin:Settings}
const href=(id:string)=>'#shell?view='+encodeURIComponent(id)
</script>
<template>
 <TtAppShell embedded :label="l('Sales','Bán hàng')" :pages="pages" :permissions="role==='admin'?['admin']:[]"
  :route="route" :href="href" v-model:workspace="workspace" :workspaces="workspaces" :locale="vi?'vi':'en'">
  <template #tools>
   <select :aria-label="l('Demo role','Vai trò thử nghiệm')" v-model="role">
    <option value="viewer">{{l('Viewer','Người xem')}}</option>
    <option value="admin">{{l('Manager','Quản lý')}}</option>
   </select>
  </template>
  <template #icon="{page}"><component :is="icons[page.id]"/></template>
  <template #default="{page}">
   <WorkspacePage :page="page" :workspace="workspace" :href="href"/>
  </template>
 </TtAppShell>
 <p class="hint">{{l('Demo data only. Change office or role to clear this view.','Dữ liệu giả lập. Đổi chi nhánh hoặc vai trò để xóa trạng thái hiện tại.')}}</p>
 <a class="tt-link" href="./shell-example.html">{{l('Open the standalone shell example','Mở ví dụ khung ứng dụng độc lập')}}</a>
</template>
<style scoped>
.hint{font-size:14px;color:var(--tt-secondary);line-height:1.6;margin:18px 0}
</style>
