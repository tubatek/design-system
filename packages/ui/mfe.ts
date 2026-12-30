import type {Application} from '@tubatek/mfe'

export interface Appearance {
 theme:'light'|'dark'
 locale:string
 dir:'ltr'|'rtl'
}
export function createDesignHost(initial:Appearance,version='1.0.0'){
 if(!/^1\.\d+\.\d+$/.test(version))throw new RangeError('Unsupported theme contract')
 const validate=(value:Appearance)=>{
  if(!['light','dark'].includes(value.theme)||!['ltr','rtl'].includes(value.dir))
   throw new RangeError('Invalid appearance')
  return Object.freeze({theme:value.theme,dir:value.dir,locale:new Intl.Locale(value.locale).toString()})
 }
 let state=validate(initial)
 const listeners=new Set<()=>void>()
 return Object.freeze({
  version,
  get size(){return listeners.size},
  snapshot:()=>state,
  subscribe(fn:()=>void){
   listeners.add(fn)
   return ()=>{listeners.delete(fn)}
  },
  update(change:Partial<Appearance>){
   state=validate({...state,...change})
   for(const fn of [...listeners])fn()
  }
 })
}
export type DesignHost=ReturnType<typeof createDesignHost>
export function designApp(host:DesignHost,mount:(root:HTMLElement,host:DesignHost)=>()=>void):Application {
 return {activate(ctx){
  ctx.signal.throwIfAborted()
  if(!/^1\.\d+\.\d+$/.test(host.version))throw new RangeError('Unsupported theme contract')
  const scope=document.createElement('div')
  const sync=()=>{
   const {theme,locale,dir}=host.snapshot()
   scope.dataset.ttTheme=theme
   scope.dataset.ttContract=host.version
   scope.lang=locale
   scope.dir=dir
  }
  sync()
  ctx.root.append(scope)
  const unsubscribe=host.subscribe(sync)
  ctx.onDispose(()=>{unsubscribe();scope.remove()})
  return mount(scope,host)
 }}
}
