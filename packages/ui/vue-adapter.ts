import {createApp,h,shallowRef,type VNodeChild} from 'vue'
import {designApp,type DesignHost,type Appearance} from './mfe'
export function vueDesignApp(host:DesignHost,view:(value:Readonly<Appearance>)=>VNodeChild){
 return designApp(host,root=>{
  const state=shallowRef(host.snapshot())
  const stop=host.subscribe(()=>{state.value=host.snapshot()})
  const app=createApp({render:()=>view(state.value)})
  try{app.mount(root)}catch(error){stop();throw error}
  return ()=>{stop();app.unmount()}
 })
}
