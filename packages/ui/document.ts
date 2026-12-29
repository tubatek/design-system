export type DocumentLine={label:string;quantity:number;unitPrice:number}
export function documentTotals(lines:readonly DocumentLine[]){
 let total=0
 const amounts=lines.map(({quantity,unitPrice})=>{
  if(!Number.isSafeInteger(quantity)||quantity<1||!Number.isSafeInteger(unitPrice)||unitPrice<0)
   throw new RangeError('Expected positive integer quantities and nonnegative integer unit prices')
  const amount=quantity*unitPrice
  total+=amount
  if(!Number.isSafeInteger(total))throw new RangeError('Document total exceeds safe integer range')
  return amount
 })
 return {amounts,total}
}
