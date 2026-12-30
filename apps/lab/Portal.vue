<script setup lang="ts">
import {computed,ref} from 'vue'
import {catalog,suggest} from '../../packages/devkit/engine.mjs'
import {lang as l,vi} from './data'
const selected=ref('TtButton')
const item=computed(()=>catalog.components.find(c=>c.name===selected.value)!)
const query=ref('TtButton')
const answer=computed(()=>suggest(query.value))
const copied=ref('')
async function copy(){
 try{await navigator.clipboard.writeText(answer.value!.code);copied.value='ok'}
 catch{copied.value='manual'}
}
</script>
<template>
 <div class="portal">
  <section class="panel">
   <div class="eyebrow">@tubatek/ui · {{catalog.version}}</div>
   <h2>{{l('Component reference','Tra cứu component')}}</h2>
   <label>{{l('Component','Thành phần')}} · {{catalog.components.length}}
    <select v-model="selected"><option v-for="c in catalog.components" :key="c.name">{{c.name}}</option></select>
   </label>
   <h3>API</h3><pre>{{item.api}}</pre>
   <h3>{{l('Example','Ví dụ')}}</h3><pre>{{item.example}}</pre>
   <p><b>{{l('Keyboard','Bàn phím')}}</b> · {{item.keys==='—'?l('No interactive control','Không có thao tác riêng'):item.keys}}</p>
   <p><b>{{l('Common mistakes','Lỗi thường gặp')}}</b> · {{vi?item.vi:item.en}}</p>
  </section>
  <section class="panel">
   <div class="eyebrow">AI · {{catalog.tokens.length}} tokens</div>
   <h2>{{l('Local suggestions','Gợi ý cục bộ')}}</h2>
   <label>{{l('Describe one control','Mô tả một thành phần')}}
    <input v-model="query" maxlength="512" @input="copied=''"/>
   </label>
   <p>{{l('Keyword matching only. Supply your own data and event handlers.','Tra theo từ khóa. Bạn cần khai báo dữ liệu và hàm xử lý sự kiện.')}}</p>
   <div role="status">{{answer?.name??l('Try a component name','Thử nhập tên component')}}</div>
   <template v-if="answer">
    <pre>{{answer.code}}</pre>
    <button class="btn primary" @click="copy">{{l('Copy snippet','Sao chép mã')}}</button>
    <span role="status">{{copied==='ok'?l('Copied','Đã chép'):copied?l('Select the code manually','Chọn mã thủ công'):''}}</span>
   </template>
  </section>
  <section class="panel setup">
   <h2>CLI · MCP</h2>
   <p>{{l('From the repository root, use an empty target.','Chạy từ gốc repo với thư mục đích trống.')}}</p>
   <pre>npm run build
npm run tt -- create demo
npm run tt -- check demo/main.js
cd demo
npm install
npm run build
npm run dev</pre>
   <p>{{l('For a local MCP client use Node and the absolute script path. Read only.','Dùng Node và đường dẫn tuyệt đối đến script cho MCP client cục bộ. Chỉ đọc.')}}</p>
   <pre>node packages/devkit/mcp.mjs</pre>
  </section>
 </div>
</template>
<style scoped>
.portal{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,360px),1fr));gap:18px}
.panel{display:grid;align-content:start;gap:14px;padding:clamp(12px,2vw,24px);min-width:0;grid-template-columns:minmax(0,1fr);overflow-wrap:anywhere}
.setup{grid-column:1/-1}
label{display:grid;gap:8px;font-weight:600}
input,select,pre{width:100%;min-width:0;padding:12px;border:1px solid var(--tt-line);border-radius:10px;color:var(--tt-ink);background:var(--tt-canvas);font:inherit}
pre{direction:ltr;text-align:left;font:13px/1.65 monospace;white-space:pre-wrap;overflow-wrap:anywhere}
p,pre,h2,h3{margin:0}
h3{font-size:15px}
.btn{justify-self:start}
</style>
