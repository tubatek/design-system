export type ShellPage={
 id:string
 label:string
 parent?:string
 permission?:string
 hidden?:boolean
}
export type Workspace={id:string;label:string}

// Resolve the full chain before exposing a route, including hidden detail pages.
export function resolveTrail(pages:readonly ShellPage[],permissions:readonly string[],id:string){
 const trail:ShellPage[]=[]
 const seen=new Set<string>()
 let current:string|undefined=id
 while(current!==undefined){
  if(seen.has(current))return []
  seen.add(current)
  const matches:ShellPage[]=pages.filter(page=>page.id===current)
  if(matches.length!==1)return []
  const page:ShellPage=matches[0]
  if(page.permission&&!permissions.includes(page.permission))return []
  trail.unshift(page)
  current=page.parent
 }
 return trail
}
