import {createWorkspace} from '@tubatek/mfe'
import {createDesignHost} from '@tubatek/ui/mfe'
import {vueDesignApp} from '@tubatek/ui/vue-adapter'
import {reactDesignApp} from '@tubatek/ui/react'
import {elementDesignApp} from '@tubatek/ui/elements'
import {createElement,useEffect} from 'react'
import {h,nextTick} from 'vue'

async function exercise(){
 history.replaceState(null,'','/lab')
 const initial={theme:'light',locale:'en',dir:'ltr'} as const
 let rejected=false
 try{createDesignHost(initial,'2.0.0')}catch(e){rejected=e instanceof RangeError}
 if(!rejected)throw Error('Unsupported major accepted')
 const host=createDesignHost(initial)
 const outlet=document.createElement('div')
 document.body.append(outlet)
 let setups=0,active=0
 const adapters=[
  vueDesignApp(host,a=>h('button',a.locale)),
  reactDesignApp(host,({appearance})=>{
   useEffect(()=>{setups++;active++;return ()=>{active--}},[])
   return createElement('button',null,appearance.locale)
  }),
  elementDesignApp(host,'tt-test-button',a=>{
   const btn=document.createElement('button')
   btn.textContent=a.locale
   return btn
  })
 ]
 for(const [i,app] of adapters.entries()){
  for(let n=0;n<100;n++){
   host.update(initial)
   const workspace=createWorkspace(outlet,[{id:'demo',path:'/lab',load:async()=>app}])
   await workspace.start()
   const shadow=outlet.querySelector('tt-test-button')?.shadowRoot
   const body=shadow??outlet
   if(body.querySelector('button')?.textContent!=='en'||host.size!==2)throw Error('Bad mount '+i)
   if(i===1&&(active!==1||setups!==2*(n+1)))throw Error('Strict Mode effect count '+setups)
   host.update({theme:'dark',locale:'ar',dir:'rtl'})
   await nextTick()
   if(!outlet.querySelector('[lang=ar][dir=rtl][data-tt-theme=dark]')||
     body.querySelector('button')?.textContent!=='ar')throw Error('Stale appearance '+i)
   workspace.stop()
   if(Number(host.size)||active||shadow?.childNodes.length||outlet.querySelector('button'))throw Error('Leak '+i)
  }
 }
 outlet.remove()
}
exercise().then(()=>document.title='verified',e=>document.title='failure '+e.message)
