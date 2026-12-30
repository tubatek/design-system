export type Direction='ltr'|'rtl'
export function localeDirection(language:string):Direction{
 const locale=new Intl.Locale(language)
 const script=locale.maximize().script
 return script&&['Arab','Hebr','Thaa','Nkoo','Adlm','Syrc','Rohg'].includes(script)?'rtl':'ltr'
}
export function localeFormat(language:string){
 const number=new Intl.NumberFormat(language)
 const date=new Intl.DateTimeFormat(language,{dateStyle:'medium',timeZone:'UTC'})
 return {
  number:(value:number)=>number.format(value),
  date:(day:string)=>{
   const instant=new Date(day+'T00:00:00Z')
   if(!Number.isFinite(instant.valueOf())||instant.toISOString().slice(0,10)!==day)
    throw new RangeError('Expected ISO calendar date')
   return date.format(instant)
  }
 }
}
