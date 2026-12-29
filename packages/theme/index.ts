export type Theme = {
  mode: 'light' | 'dark'
  density: 'compact' | 'comfortable'
  colors?: { action: string }
}

// Only the primary action is brandable. Derive its foreground at >= 4.5:1.
function foreground(hex:string){
  const [r,g,b]=hex.slice(1).match(/../g)!.map(x=>parseInt(x,16)/255)
    .map(v=>v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4)
  return 0.2126*r+0.7152*g+0.0722*b>0.179 ? '#000000' : '#ffffff'
}

function validate(t:Theme){
  if(!t || typeof t.mode!=='string' || typeof t.density!=='string' || Object.keys(t).some(k=>!['mode','density','colors'].includes(k)) ||
    !['light','dark'].includes(t.mode) || !['compact','comfortable'].includes(t.density))
    throw new TypeError('Invalid theme')
  if(t.colors!==undefined && (!t.colors || Object.keys(t.colors).join()!=='action' ||
    typeof t.colors.action!=='string' || !/^#[0-9a-f]{6}$/i.test(t.colors.action)))
    throw new TypeError('Expected action as #RRGGBB')
}

const scopes=new WeakMap<HTMLElement,AbortController>()
export function createTheme(root:HTMLElement){
  function clear(){
    root.removeAttribute('data-tt-theme')
    root.removeAttribute('data-tt-density')
    root.style.removeProperty('--tt-action')
    root.style.removeProperty('--tt-on-action')
  }
  function reset(){
    const previous=scopes.get(root)
    scopes.delete(root)
    clear()
    previous?.abort()
  }
  function render(t:Theme){
    root.dataset.ttTheme=t.mode
    root.dataset.ttDensity=t.density
    if(t.colors){
      root.style.setProperty('--tt-action',t.colors.action)
      root.style.setProperty('--tt-on-action',foreground(t.colors.action))
    }
  }
  return {
    reset,
    apply(t:Theme){
      validate(t)
      reset()
      render(t)
    },
    async switchTenant(id:string,load:(id:string,signal:AbortSignal)=>Promise<Theme>){
      reset()
      const request=new AbortController()
      scopes.set(root,request)
      try{
        const t=await load(id,request.signal)
        if(request.signal.aborted)return false
        validate(t)
        render(t)
        return true
      }catch(e){
        if(request.signal.aborted)return false
        throw e
      }finally{
        if(scopes.get(root)===request)scopes.delete(root)
      }
    }
  }
}
