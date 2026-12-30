import {readFileSync,writeFileSync} from 'node:fs'
import {parse} from '@vue/compiler-sfc'
import ts from 'typescript'
import assert from 'node:assert/strict'
import {compile,source} from './tokens.mjs'
const read=file=>readFileSync(file,'utf8').replaceAll('\r\n','\n')
const entries={
 Button:['save submit nút lưu','>Save</TtButton>','Enter / Space','Guard repeated clicks with loading.','Dùng loading để tránh gửi lặp.'],
 Link:['link navigate liên kết',' href="#home">Home</TtLink>','Enter','Provide a real href.','Cần href hợp lệ.'],
 Badge:['badge status nhãn trạng thái',' label="Paid" tone="success"/>','—','Include a text label.','Cần nhãn chữ bên cạnh màu.'],
 Dialog:['dialog modal hộp thoại',' v-model:open="open" title="Confirm">Review</TtDialog>','Tab · Shift+Tab · Esc','Bind open for dismissal.','Liên kết open để đóng.'],
 Toast:['toast notification thông báo',' message="Saved" @dismiss="close"/>','Tab · Enter','Clear message on dismiss.','Xóa message khi đóng.'],
 Field:['field label nhãn trường',' label="Name" v-slot="{control}"><input v-bind="control"></TtField>','Tab','Bind control to the input.','Gắn control vào ô nhập.'],
 Input:['email text nhập tên',' label="Email" type="email" v-model="email"/>','Tab','Provide a visible label.','Hiển thị nhãn cho ô nhập.'],
 Date:['date ngày tháng',' label="Due" v-model="day"/>','Tab · ↑ ↓','Use YYYY-MM-DD.','Dùng YYYY-MM-DD.'],
 Money:['money currency tiền tệ',' label="Total" currency="VND" v-model="amount"/>','Tab','Keep decimal strings.','Giữ số tiền dưới dạng chuỗi.'],
 Select:['select dropdown chọn thành phố',' label="City" :options="cities" v-model="city"/>','↑ ↓ · Enter · Esc','Use distinct values.','Giá trị phải khác nhau.'],
 DataGrid:['table grid bảng dữ liệu',' label="Orders" :rows="rows" :columns="columns"/>','← ↑ ↓ → · F2 · Esc','Require unique row IDs.','Mã dòng phải duy nhất.'],
 AppShell:['navigation workspace khung điều hướng',' label="ERP" :pages="pages" :permissions="[]" :workspaces="spaces" workspace="a" route="home" :href="href"/>','Tab · Enter · Esc','Check route permissions.','Kiểm tra quyền truy cập trang.'],
 Region:['boundary retry vùng lỗi',' @retry="reload">Report</TtRegion>','Tab · Enter','Provide a retry handler.','Xử lý sự kiện retry.'],
 ListState:['loading empty tải trống',' state="empty"/>','Tab · Enter (retry)','Set ready to show content.','Đặt ready để hiện nội dung.'],
 DetailPage:['detail chi tiết',' title="Order" back-label="Back" @back="back"/>','Tab · Enter','Handle back.','Xử lý sự kiện back.'],
 Wizard:['wizard steps các bước',' :steps="steps" v-model:step="step" finish-label="Done"/>','Tab · Enter','Start at index 0.','Bắt đầu ở vị trí 0.'],
 Approval:['approve approval phê duyệt',' record-id="A" @approve="approve"/>','Enter · Esc','Recheck permission on server.','Kiểm tra lại quyền ở máy chủ.'],
 Document:['invoice document hóa đơn',' title="Invoice" :lines="lines"/>','—','Validate amounts before rendering.','Kiểm tra số tiền trước khi hiển thị.'],
 Kpi:['kpi metric chỉ số',' label="Revenue" :value="20" :previous="10" period="Q1" :selected="false" :format-value="String"/>','Enter / Space','Use null for missing values.','Dùng null khi thiếu số liệu.'],
 ComparisonChart:['chart graph biểu đồ',' title="Sales" unit="VND" current-label="Q2" previous-label="Q1" :data="points"/>','Tab · Enter','Keep comparison units consistent.','Thống nhất đơn vị so sánh.'],
 Locale:['rtl language locale ngôn ngữ',' lang="ar"><bdi>INV-01</bdi></TtLocale>','—','Use valid language tags.','Dùng mã ngôn ngữ hợp lệ.']
}
const names=[...read('packages/ui/index.ts').matchAll(/default as Tt(\w+)/g)].map(m=>m[1])
assert.deepEqual(names,Object.keys(entries))
const components=names.map(key=>{
 const file='packages/ui/'+key+'.vue'
 const {descriptor}=parse(read(file))
 const src=ts.createSourceFile(file,descriptor.scriptSetup.content,ts.ScriptTarget.Latest,true,ts.ScriptKind.TS)
 const api=[]
 function visit(node){
  if(ts.isCallExpression(node)&&/^define(Props|Model|Emits)$/.test(node.expression.getText()))api.push(node.getText())
  ts.forEachChild(node,visit)
 }
 visit(src)
 const [keywords,markup,keys,en,vi]=entries[key]
 return {name:'Tt'+key,keywords,api:api.join('\n'),example:'<Tt'+key+markup,keys,en,vi}
})
const tokens=[...new Set([...compile(source).matchAll(/(--tt-[\w-]+):/g)].map(m=>m[1]))]
const version=JSON.parse(read('package.json')).version
const path='packages/devkit/catalog.json'
const json=JSON.stringify({version,components,tokens},null,2)+'\n'
if(process.argv.includes('--write'))writeFileSync(path,json)
else assert.equal(read(path),json,'Catalog drift')
