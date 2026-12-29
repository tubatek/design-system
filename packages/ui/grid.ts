export type GridRow={id:string;[key:string]:string|number|null}
export type GridColumn={
  key:string
  label:string
  numeric?:boolean
  editable?:boolean
  width?:number
}
export type GridChange={id:string;key:string;value:string}
export type GridSearch=(query:string,signal:AbortSignal)=>Promise<readonly string[]>

export function fold(value:string){
  return value.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('đ','d')
}
const compare=new Intl.Collator('vi',{numeric:true,sensitivity:'base'}).compare
export function sortRows(rows:readonly GridRow[],key:string,direction:number){
  if(!direction)return rows
  return [...rows].sort((a,b)=>{
    const x=a[key],y=b[key]
    const emptyX=x==null||x==='',emptyY=y==null||y===''
    if(emptyX||emptyY)return Number(emptyX)-Number(emptyY)
    return direction*(typeof x==='number'&&typeof y==='number'?x-y:compare(String(x),String(y)))
  })
}
