import {createElement,StrictMode,useSyncExternalStore,type ComponentType} from 'react'
import {createRoot} from 'react-dom/client'
import {flushSync} from 'react-dom'
import {designApp,type DesignHost,type Appearance} from './mfe'
export function reactDesignApp(host:DesignHost,View:ComponentType<{appearance:Readonly<Appearance>}>){
 function Bridge(){
  const appearance=useSyncExternalStore(host.subscribe,host.snapshot)
  return createElement(View,{appearance})
 }
 return designApp(host,root=>{
  const app=createRoot(root)
  flushSync(()=>app.render(createElement(StrictMode,null,createElement(Bridge))))
  return ()=>app.unmount()
 })
}
