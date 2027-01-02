<script setup lang="ts">
import {computed,ref,watch,watchEffect,onMounted,onUnmounted,nextTick} from 'vue'
import {Palette as PaletteIcon,PanelLeft,Search,Sun,Moon,ArrowRight,ArrowUpRight,ChevronRight,Menu,X,Copy,Download,Check,BookOpen,Languages,Box,Layers,Braces,ExternalLink} from '../../packages/icons/symbols'
import {createTheme,overrides,palettes,type Theme,type Palette} from '../../packages/theme'
import foundation from '../../packages/tokens/foundations.json'
import {uiVersion} from '../../package.json'
import {stored,save,lang as l,vi,pages,label,tokens,foundations,type Page} from './data'
import {defineAsyncComponent} from 'vue'
const CalendarDemo=defineAsyncComponent(()=>import('./CalendarDemo.vue'))
const Portal=defineAsyncComponent(()=>import('./Portal.vue'))
const Integration=defineAsyncComponent(()=>import('./Integration.vue'))
const QuantitiesDemo=defineAsyncComponent(()=>import('./QuantitiesDemo.vue'))
import Access from './Access.vue'
import Analytics from './Analytics.vue'
import Business from './Business.vue'
import Workspace from './Workspace.vue'
import Grid from './Grid.vue'
import Forms from './Forms.vue'
import Core from './Core.vue'
import Studio from './Studio.vue'
import Playground from './Playground.vue'
import roadmap from '../../docs/roadmap.json'
const rtl=ref(stored('tt-dir')==='rtl')
const theme=ref<'dark'|'light'>(stored('tt-mode')==='dark'?'dark':'light')
const picker=ref<HTMLDialogElement>()
const saved=stored('tt-palette')
const hex=stored('tt-custom-action')
const valid=hex && /^#[a-f0-9]{6}$/i.test(hex)
const custom=ref(valid?hex:foundation.color.ocean[600])
const palette=ref<Palette>(saved && Object.hasOwn(palettes,saved) && (saved!=='custom'||valid)
 ? saved as Palette : 'ocean-gold')
const config=computed<Theme>(()=>({
 mode:theme.value,density:'comfortable',palette:palette.value,
 ...(palette.value==='custom'?{colors:{action:custom.value}}:{})
}))
function swatch(id:Palette){
 const {action,accent}=overrides({
  mode:theme.value,density:'comfortable',palette:id,
  ...(id==='custom'?{colors:{action:custom.value}}:{})
 })
 const base=foundation.color.ocean[theme.value==='dark'?300:600]
 return {background:`linear-gradient(110deg,${action??base} 60%,${accent??foundation.color.gold[500]} 60%)`}
}
const scope=createTheme(document.documentElement)
watch(config,value=>scope.apply(value),{immediate:true})
watch(palette,value=>{
 if(value==='custom')save('tt-custom-action',custom.value)
 save('tt-palette',value)
})
watch(custom,value=>save('tt-custom-action',value))
watch(theme,value=>save('tt-mode',value))
watch(rtl,value=>save('tt-dir',value?'rtl':'ltr'))
watch(vi,value=>save('tt-lang',value?'vi':'en'))
const page=ref<Page>('overview')
const collapsed=ref(false),mobile=ref(false)
const query=ref(''),search=ref(''),group=ref('all'),toast=ref(''),failed=ref('')
const modal=ref<HTMLDialogElement>(),drawer=ref<HTMLDialogElement>(),input=ref<HTMLInputElement>(),main=ref<HTMLElement>()
const mobileToggle=ref<HTMLButtonElement>()
const all=computed(()=>tokens(theme.value,overrides(config.value)))
const groups=['all','color','semantic','type','font','space','radius']
const gname=(g:string)=>g==='all'?l('All','Tất cả'):g==='semantic'?l('Semantic','Ngữ nghĩa'):g==='font'?l('Fonts','Phông chữ'):label(g)
const visible=computed(()=>all.value.filter(x=>(group.value==='all'||x.group===group.value)&&('--tt-'+x.name+' '+x.value+' '+(x.ref||'')).toLowerCase().includes(query.value.trim().toLowerCase())))
const related=computed(()=>pages.filter(p=>[p[0],p[1],p[2]].join(' ').toLowerCase().includes(search.value.trim().toLowerCase())))
const results=computed(()=>all.value.filter(x=>('--tt-'+x.name+' '+x.value).includes(search.value.trim().toLowerCase())).slice(0,8))
const over=computed(()=>page.value==='overview')
const sections=computed(()=>[
 {title:l('Workspace','Không gian'),items:pages.slice(0,3)},
 {title:l('Foundations','Nền tảng'),items:foundations},
 {title:l('Tools','Công cụ'),items:pages.slice(7)}
])
let timer=0
function notify(message:string){toast.value=message;clearTimeout(timer);timer=window.setTimeout(()=>toast.value='',2200)}
async function copy(text:string){
 try{await navigator.clipboard.writeText(text);notify(l('Copied to clipboard','Đã sao chép'))}
 catch{failed.value=text;await nextTick();document.querySelector<HTMLTextAreaElement>('#manual')?.select()}
}
const viewRoute=ref('home')
function hash(){
 const inside=page.value==='shell'
 const [route,params]=location.hash.slice(1).split('?')
 page.value=pages.find(p=>p[0]===route)?.[0]||'overview'
 viewRoute.value=new URLSearchParams(params).get('view')||'home'
 query.value=new URLSearchParams(params).get('q')||''
 group.value=page.value==='tokens'?'all':page.value
 mobile.value=false;modal.value?.close();drawer.value?.close()
 if(inside&&page.value==='shell')return
 window.scrollTo(0,0)
 nextTick(()=>main.value?.focus({preventScroll:true}))
}
function go(id:string,term=''){
 const target='#'+id+(term?'?q='+encodeURIComponent(term):'')
 if(location.hash===target)hash()
 else location.hash=target
}
const searchButton=ref<HTMLButtonElement>()
function openSearch(){
 search.value=''
 if(drawer.value?.open){
  drawer.value.close()
  // Give the search dialog a return target that stays visible across breakpoints.
  searchButton.value?.focus()
 }
 modal.value?.showModal();nextTick(()=>input.value?.focus())
}
function closeDrawer(){
 mobile.value=false
 // A wider viewport can hide the button the dialog normally restores focus to.
 if(!modal.value?.open&&mobileToggle.value&&!mobileToggle.value.getClientRects().length){
  main.value?.focus({preventScroll:true})
 }
}
function key(e:KeyboardEvent){
 if(picker.value?.open||document.querySelector('.tt-dialog[open]'))return
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch()}
}
function toggleLang(){vi.value=!vi.value}
watchEffect(()=>{
 document.documentElement.dir=rtl.value?'rtl':'ltr'
 document.documentElement.lang=vi.value?'vi':'en'
 document.title=label(page.value)+' · TubaTek Design Lab'
})
onMounted(()=>{hash();window.addEventListener('hashchange',hash);window.addEventListener('keydown',key)})
onUnmounted(()=>{window.removeEventListener('hashchange',hash);window.removeEventListener('keydown',key);clearTimeout(timer)})
watch(mobile,open=>{if(open)drawer.value?.showModal()})
const menuTitle=computed(()=>l('Toggle navigation','Bật tắt menu'))
const details=computed(()=>[
 l('Palettes and roles','Bảng màu và vai trò'),l('Type scale and weights','Cỡ và độ đậm chữ'),l('4px spacing scale','Theo đơn vị 4px'),l('Corner rounding','Độ cong góc')
])
const tokenCount=(id:string)=>all.value.filter(r=>r.group===id).length
const currentExample=computed(()=>l('The quick brown fox','Đơn hàng đã duyệt'))
</script>

<template>
<div class="shell" :class="{collapsed}">
 <a class="skip" href="#main" @click.prevent="main?.focus()">{{l('Skip to content','Đến nội dung')}}</a>
 <aside class="rail"><div class="wordmark"><img :src="'./mark.svg'" alt="">TubaTek</div><div id="navtarget"></div></aside>
 <dialog class="drawer" ref="drawer" :aria-label="menuTitle" @close="closeDrawer" @click.self="drawer?.close()">
   <div class="wordmark"><img :src="'./mark.svg'" alt="">TubaTek<button class="icon" :aria-label="l('Close','Đóng')" @click="drawer?.close()"><X/></button></div>
   <div id="mobiletarget"></div>
 </dialog>
 <Teleport defer :to="mobile?'#mobiletarget':'#navtarget'">
   <nav :aria-label="l('Design Lab navigation','Điều hướng')">
   <section v-for="section in sections" :key="section.title">
    <h2>{{section.title}}</h2>
    <a v-for="item in section.items" :key="item[0]" :href="'#'+item[0]" :aria-current="page===item[0]?'page':undefined" @click.prevent="go(item[0])">
     <component :is="item[3]"/>{{label(item[0])}}
    </a>
   </section>
   </nav>
   <div class="railfoot"><a href="https://github.com/tubatek/design-system" target="_blank" rel="noopener"><Box/>GitHub<ArrowUpRight/></a>
   <div class="version"><span class="dot"></span>v{{uiVersion}}</div></div>
 </Teleport>
 <div class="body">
 <header class="bar">
  <button :aria-expanded="!collapsed" class="icon desktop" :aria-label="menuTitle" @click="collapsed=!collapsed"><PanelLeft/></button>
  <button ref="mobileToggle" :aria-expanded="mobile" class="icon mobile" :aria-label="menuTitle" @click="($event.currentTarget as HTMLElement).focus();mobile=true"><Menu/></button>
  <span class="vline"></span><a href="#overview">Design Lab</a><ChevronRight class="crumb tt-directional"/><strong class="trail">{{label(page)}}</strong>
  <div class="actions">
   <button ref="searchButton" class="search" aria-keyshortcuts="Control+k Meta+k" :aria-label="l('Search the lab… Ctrl K','Tìm trong Lab… Ctrl K')" @click="openSearch"><Search/><span>{{l('Search the lab…','Tìm trong Lab…')}}</span><kbd>Ctrl K</kbd></button>
   <button class="icon palette" aria-haspopup="dialog" :title="palettes[palette]" :aria-label="l('Color palette','Bảng màu')" @click="($event.currentTarget as HTMLElement).focus();picker?.showModal()"><PaletteIcon/></button>
   <button class="icon" :aria-label="l('Switch theme','Đổi giao diện')" @click="theme=theme==='dark'?'light':'dark'"><component :is="theme==='light'?Moon:Sun"/></button>
   <span class="vline"></span>
   <button :lang="vi?'en':'vi'" class="language" :aria-label="l('VI · Tiếng Việt','EN · English')" @click="toggleLang"><Languages/>{{vi?'EN':'VI'}}</button>
  </div>
 </header>
 <main id="main" tabindex="-1" ref="main">
 <template v-if="over">
   <section class="hero">
    <img class="art" :src="'./layers.svg'" alt="">
    <div class="herotext"><div class="eyebrow"><Layers/>{{l('Design system','Hệ thống thiết kế')}}</div>
    <h1>TubaTek Design Lab</h1>
    <p>{{l('Explore the visual foundations and design tokens that shape TubaTek applications.','Khám phá nền tảng thị giác và các token thiết kế của hệ sinh thái ứng dụng TubaTek.')}}</p>
    <div class="row"><a class="btn primary" href="#tokens">{{l('Explore tokens','Khám phá token')}}<ArrowRight class="tt-directional"/></a><a class="btn outline" href="#start"><BookOpen/>{{label('start')}}</a></div></div>
   </section>
   <section class="section"><div class="heading"><h2>{{l('Foundations','Nền tảng')}}</h2><a href="#tokens">{{l('View all tokens','Xem mọi token')}}<ArrowRight class="tt-directional"/></a></div>
    <div class="cards"><a class="card panel" v-for="(item,i) in foundations" :key="item[0]" :href="'#'+item[0]">
      <div aria-hidden="true" class="specimen" :class="item[0]">
       <template v-if="i===0"><i v-for="n in ['color-ocean-200','focus','link','ink','accent']" :key="n" :style="{background:'var(--tt-'+n+')'}"></i></template>
       <template v-if="i===1"><b>Aa</b><em>Aa</em></template>
       <template v-if="i===2"><i v-for="n in 5" :key="n" :style="{height:(9+n*8)+'px'}"></i></template>
       <template v-if="i===3"><i v-for="n in [2,9,18]" :key="n" :style="{borderTopLeftRadius:n+'px'}"></i></template>
      </div>
      <div class="cardlabel"><strong>{{label(item[0])}}</strong><ArrowUpRight/></div><p>{{details[i]}}</p>
    </a></div>
   </section>
 </template>
 <div v-else class="pagehead"><div class="eyebrow">TubaTek</div><h1>{{label(page)}}</h1></div>
 <section v-if="over||page==='play'" :class="{section:over}">
   <div class="heading"><h2 v-if="over">{{l('Live playground','Thử nghiệm trực tiếp')}}</h2><span v-else>{{l('Preview samples using the current theme.','Mẫu thử dùng giao diện đang chọn.')}}</span>
   <a v-if="over" href="#play">{{l('Open playground','Mở khu thử nghiệm')}}<ArrowUpRight/></a></div>
   <Playground @copy="copy" @notify="notify"/>
 </section>
 <section v-else-if="page==='tokens'||foundations.some(f=>f[0]===page)">
  <div class="toolbar">
   <label class="filter"><Search/><input :aria-label="l('Filter tokens','Lọc token')" :placeholder="l('Filter by name or value','Lọc tên hoặc giá trị')" v-model="query"></label>
   <select v-if="page==='tokens'" v-model="group" :aria-label="l('Collection','Bộ token')"><option v-for="g in groups" :key="g" :value="g">{{gname(g)}} {{g==='all'?all.length:tokenCount(g)}}</option></select>
   <a v-for="ext in ['CSS','JSON']" :key="ext" class="btn outline" :href="'./tokens/tokens.'+ext.toLowerCase()" download><Download/>{{ext}}</a>
  </div>
  <p role="status" class="hint">{{visible.length}} {{l('tokens · Select a token to copy its CSS variable. Downloads include all collections.','token · Chọn để sao chép biến CSS. Tệp tải về chứa mọi bộ token.')}}</p>
  <div class="tokenlist" :class="{tiles:page==='color'}">
   <button v-for="t in visible" :key="t.name" class="token panel" @click="copy('var(--tt-'+t.name+')')">
    <span v-if="t.group==='color'||t.group==='semantic'" class="chip" :style="{background:t.value}"></span>
    <span v-else-if="t.group==='space'" class="measure"><i :style="{width:t.value}"></i></span>
    <span v-else-if="t.group==='radius'" class="round" :style="{borderRadius:t.value}"></span>
    <code>--tt-{{t.name}}</code><span v-if="t.group==='type'" :style="{font:'var(--tt-'+t.name+')'}" class="phrase">{{currentExample}}</span>
    <small>{{t.value}}</small><Copy/>
   </button>
  </div>
  <button class="btn outline" v-if="!visible.length" @click="query='';group=page==='tokens'?'all':page">{{l('No results · Reset filter','Không tìm thấy · Đặt lại')}}</button>
 </section>
 <section class="guide" v-else-if="page==='start'">
  <h2>{{l('Use the foundations','Sử dụng nền tảng')}}</h2>
  <p>{{l('Download tokens.css, load it once in the host and share the variables with each app. System fonts are used.','Tải tokens.css, nạp một lần ở host rồi dùng biến CSS trong từng ứng dụng. Dùng phông hệ thống.')}}</p>
  <a class="btn primary" href="./tokens/tokens.css" download><Download/>tokens.css</a>
  <pre>&lt;link rel="stylesheet" href="./tokens.css"&gt;

.card {
  color: var(--tt-ink);
  background: var(--tt-surface);
  padding: var(--tt-space-4);
  font: var(--tt-type-body);
  border-radius: var(--tt-radius-lg);
}</pre>
  <h2>{{l('Scope a theme','Giới hạn giao diện')}}</h2>
  <p>{{l('Set data-tt-theme="dark" on a container. Nested apps inherit the roles, including across Shadow DOM. Choose light to reset a subtree.','Đặt data-tt-theme="dark" trên phần tử cha. Các app con kế thừa biến kể cả qua Shadow DOM. Đặt light để đổi lại cho một vùng.')}}</p>
  <a class="btn outline" href="#tokens"><Braces/>{{label('tokens')}}</a>
 </section>
 <section v-else-if="page==='brand'" class="guide">
  <div class="panel wordmark specimenLogo"><img :src="'./mark.svg'" alt="">TubaTek</div>
  <h2>{{l('A shared visual language','Ngôn ngữ thị giác chung')}}</h2>
  <p>{{l('Three geometric pieces form a T. Keep the mark upright, at least 24px wide, with a clear margin equal to one quarter of its width.','Ba hình ghép thành chữ T. Giữ biểu tượng thẳng, rộng tối thiểu 24px và chừa khoảng trống bằng một phần tư chiều rộng.')}}</p>
  <a href="./mark.svg" download class="btn outline"><Download/>SVG</a>
  <p>{{l('Ocean Blue leads the default palette. Reserve Golden Sun for accents and label each status. Use sentence case and tabular numbers in business tables.','Dùng xanh đại dương cho thao tác chính mặc định và vàng làm điểm nhấn. Luôn ghi nhãn trạng thái bên cạnh màu. Căn số dạng bảng cho dữ liệu nghiệp vụ.')}}</p>
 </section>
 <Portal v-else-if="page==='portal'"/>
 <Integration v-else-if="page==='integration'" :theme="theme" :rtl="rtl" :config="config"/>
 <Access v-else-if="page==='access'" v-model:rtl="rtl"/>
 <Analytics v-else-if="page==='analytics'"/>
 <QuantitiesDemo v-else-if="page==='quantities'"/>
 <Business v-else-if="page==='business'" :route="viewRoute"/>
 <Workspace v-else-if="page==='shell'" :route="viewRoute"/>
 <Grid v-else-if="page==='grid'"/>
 <CalendarDemo v-else-if="page==='calendar'" :rtl="rtl"/>
 <Forms v-else-if="page==='forms'"/>
 <Core v-else-if="page==='core'"/>
 <Studio v-else-if="['theme','layout','icons'].includes(page)" :key="page" :page="page"/>
 <section v-else class="plan"><a v-for="s in roadmap" :key="s.id" class="panel milestone" :href="'https://github.com/tubatek/design-system/blob/main/docs/roadmap.md#'+s.id.toLowerCase()" target="_blank" rel="noopener">
 <b>{{s.id}}</b><div><strong>{{vi?s.vi:s.en}}</strong><p>{{vi?s.goal:s.summary}}</p></div><ExternalLink/></a></section>
 </main>
 </div>
 <dialog ref="picker" class="picker" aria-labelledby="picker-heading">
  <div class="heading"><h2 id="picker-heading">{{l('Color palette','Bảng màu')}}</h2>
   <button class="icon" :aria-label="l('Close','Đóng')" @click="picker?.close()"><X/></button>
  </div>
  <label v-for="(title,id) in palettes" :key="id">
   <input type="radio" name="palette" :value="id" v-model="palette">
   <span>{{id==='custom'?l(title,'Thương hiệu tùy chỉnh'):title}}</span>
   <i aria-hidden="true" :style="swatch(id)"></i>
  </label>
  <label v-if="palette==='custom'">{{l('Action color','Màu nút')}}<input type="color" v-model="custom"><code>{{custom}}</code></label>
  <button class="btn primary" @click="picker?.close()">{{l('Done','Xong')}}</button>
 </dialog>
 <dialog ref="modal" class="finder" :aria-label="l('Search','Tìm kiếm')" @click.self="modal?.close()">
  <div><div class="filter"><Search/><input ref="input" v-model="search" :placeholder="l('Search pages and tokens','Tìm trang và token')" :aria-label="l('Search pages and tokens','Tìm trang và token')" @keydown.enter.prevent="related.length?go(related[0][0]):results.length&&go('tokens',results[0].name)"><button class="icon" :aria-label="l('Close','Đóng')" @click="modal?.close()"><X/></button></div>
  <div class="matches"><button v-for="row in related" :key="row[0]" @click="go(row[0])"><component :is="row[3]"/>{{label(row[0])}}</button>
  <button v-for="t in results" :key="t.name" @click="go('tokens',t.name)"><Braces/>--tt-{{t.name}}</button>
  <p v-if="!results.length&&!related.length" role="status">{{l('No results','Không tìm thấy')}}</p></div></div>
 </dialog>
 <div role="status" class="toast" v-if="toast"><Check/>{{toast}}</div>
 <div v-if="failed" class="manual panel" @keydown.esc="failed=''"><textarea id="manual" readonly :value="failed" :aria-label="l('Copy','Sao chép')"></textarea><button class="icon" aria-label="OK" @click="failed=''"><X/></button></div>
</div>
</template>
