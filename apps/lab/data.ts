import t from '../../packages/tokens/foundations.json'
import {Calendar,Settings,AnalyticsIcon,FileText,ListChecks,Blocks,Shapes,Columns3,LayoutGrid,BookOpen,Palette,Type,Ruler,Radius,Braces,Map,PanelsTopLeft,PenTool} from '../../packages/icons/symbols'
import {ref} from 'vue'

export function stored(key:string){
 try{return localStorage.getItem(key)}catch{return null}
}
export function save(key:string,value:string){
 try{localStorage.setItem(key,value)}catch{/* Keep the in-memory choice */}
}
export const vi=ref(stored('tt-lang')==='vi')
export const lang=(en:string,vn:string)=>vi.value?vn:en
export const pages=[
 ['overview','Overview','Tổng quan',LayoutGrid],
 ['start','Getting started','Bắt đầu',BookOpen],
 ['brand','Brand identity','Nhận diện',PenTool],
 ['color','Colors','Màu sắc',Palette],
 ['type','Typography','Kiểu chữ',Type],
 ['space','Spacing','Khoảng cách',Ruler],
 ['radius','Radius','Bo góc',Radius],
 ['portal','Developer portal','Cổng lập trình',BookOpen],
 ['integration','Frameworks & MFE','Tích hợp MFE',Blocks],
 ['access','Accessibility','Trợ năng',Settings],
 ['analytics','Analytics','Phân tích',AnalyticsIcon],
 ['quantities','Quantities & money','Đại lượng và tiền tệ',Ruler],
 ['business','Business patterns','Mẫu nghiệp vụ',FileText],
 ['shell','App shell','Khung ứng dụng',PanelsTopLeft],
 ['grid','Data grid','Bảng dữ liệu',Columns3],
 ['calendar','Calendar','Lịch',Calendar],
 ['forms','Forms & validation','Biểu mẫu',ListChecks],
 ['core','Core components','Thành phần UI',Blocks],
 ['theme','Theme studio','Chủ đề',Palette],
 ['icons','Icons','Biểu tượng',Shapes],
 ['layout','Layout','Bố cục',Columns3],
 ['tokens','Token explorer','Tra cứu token',Braces],
 ['play','Playground','Thử nghiệm',PanelsTopLeft],
 ['roadmap','Roadmap','Lộ trình',Map]
] as const
export type Page=typeof pages[number][0]
export const label=(id:string)=>{
 const p=pages.find(row=>row[0]===id)!
 return lang(p[1],p[2])
}
export const foundations=pages.slice(3,7)
export type Token={group:string,name:string,value:string,ref?:string}
export function tokens(mode:'light'|'dark',values:Record<string,string>={}){
 const rows:Token[]=[]
 for(const [family,colors] of Object.entries(t.color))for(const [step,value] of Object.entries(colors))
   rows.push({group:'color',name:'color-'+family+'-'+step,value})
 for(const [role,ref] of Object.entries(t.modes[mode])){
   const name=role.replace(/[A-Z]/g,c=>'-'+c.toLowerCase())
   rows.push({group:'semantic',name,ref:values[name]?undefined:ref,value:values[name]??rows.find(x=>x.name==='color-'+ref)!.value})
 }
 for(const group of ['space','radius'] as const)for(const [name,n] of Object.entries(t[group]))
   rows.push({group,name:group+'-'+name,value:n+'px'})
 for(const [name,[size,line,weight]] of Object.entries(t.type))
   rows.push({group:'type',name:'type-'+name,value:size+'px / '+line+'px · '+weight})
 for(const [name,value] of Object.entries(t.font))rows.push({group:'font',name:'font-'+name,value})
 return rows
}
