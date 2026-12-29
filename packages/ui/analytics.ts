export type MetricValue=number|null
export type ChartDatum={label:string;value:MetricValue;previous:MetricValue}
export type CsvValue=string|number|null

export function compareMetric(value:MetricValue,previous:MetricValue){
 if(value===null||previous===null||previous===0)return null
 return (value-previous)/Math.abs(previous)*100
}

// Include the zero baseline even for negative-only series. A missing point breaks the line.
export function chartGeometry(data:readonly ChartDatum[],width=640){
 const values=data.flatMap(row=>[row.value,row.previous]).filter((n):n is number=>n!==null)
 if(!values.every(Number.isFinite))throw new RangeError('Expected finite chart values')
 const low=Math.min(0,...values),high=Math.max(0,...values)
 const raw=(high-low||1)/4
 const magnitude=10**Math.floor(Math.log10(raw))
 const step=([1,2,2.5,5,10].find(x=>x*magnitude>=raw)??10)*magnitude
 const min=Math.floor(low/step),max=Math.ceil(high/step)||(min===0?4:0)
 const y=(v:number)=>200-(v/step-min)*180/(max-min)
 const ticks=Array.from({length:max-min+1},(_,i)=>({value:(min+i)*step,y:y((min+i)*step)}))
 const pitch=(width-76)/Math.max(data.length,1)
 const barWidth=Math.min(54,pitch*0.48)
 const baseline=y(0)
 let path='',connected=false
 const points=data.map((row,i)=>{
  const x=60+pitch*(i+.5)
  const previousY=row.previous===null?null:y(row.previous)
  if(previousY!==null)path+=(connected?'L':'M')+x+' '+previousY+' '
  connected=previousY!==null
  const top=row.value===null?baseline:y(row.value)
  return {...row,x,previousY,barY:Math.min(top,baseline),height:Math.abs(baseline-top)}
 })
 return {ticks,points,barWidth,baseline,path:path.trim()}
}

export function reportCsv(rows:readonly (readonly CsvValue[])[]){
 function field(cell:CsvValue){
  if(typeof cell==='number'){
   if(!Number.isFinite(cell))throw new RangeError('Expected finite CSV number')
   return String(cell)
  }
  let value=cell??''
  if(/^[\s\p{Cf}]*[=+\-@＝＋－＠]|^[\t\r\n]/u.test(value))value="'"+value
  return '"'+value.replaceAll('"','""')+'"'
 }
 return '\uFEFF'+rows.map(row=>row.map(field).join(',')).join('\r\n')+'\r\n'
}
