import {designApp,type DesignHost,type Appearance} from './mfe'

export function elementDesignApp(host:DesignHost,tag:string,render:(value:Readonly<Appearance>)=>HTMLElement){
 return designApp(host,root=>{
  if(!customElements.get(tag))customElements.define(tag,class extends HTMLElement{
   constructor(){super();this.attachShadow({mode:'open'})}
  })
  const element=document.createElement(tag)
  const shadow=element.shadowRoot
  if(!shadow)throw new Error('Expected open shadow root')
  const paint=()=>shadow.replaceChildren(render(host.snapshot()))
  paint()
  root.append(element)
  const stop=host.subscribe(paint)
  return ()=>{stop();shadow.replaceChildren();element.remove()}
 })
}
