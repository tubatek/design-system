// Non-negative amounts only. Keep the draft and normalized amount as strings.
export function parseMoney(raw:string,currency:'VND'|'USD'):string|null {
  const text=raw.trim()
  if(currency==='VND')return /^\d+$/.test(text)?BigInt(text).toString():null
  if(currency!=='USD'||!/^\d+(?:[.,]\d{1,2})?$/.test(text))return null
  const [whole,cents='']=text.split(/[.,]/)
  return BigInt(whole).toString()+'.'+cents.padEnd(2,'0')
}

export function latestValidation<T>(){
  let current:AbortController|undefined
  function cancel(){
    current?.abort()
    current=undefined
  }
  return {
    cancel,
    async run(check:(signal:AbortSignal)=>Promise<T>){
      cancel()
      const task=new AbortController()
      current=task
      try{
        const result=await check(task.signal)
        if(!task.signal.aborted)return {result}
      }catch(error){
        if(!task.signal.aborted)throw error
      }finally{
        if(current===task)current=undefined
      }
    }
  }
}
