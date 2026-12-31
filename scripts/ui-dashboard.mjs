import {readFileSync,writeFileSync,appendFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {measure} from './ui-measure.mjs'
import {limits,gate,coverageFloor} from './ui-budgets.mjs'

const path='docs/dashboard/'
const read=name=>readFileSync(path+name,'utf8').replaceAll('\r\n','\n')
const rows=JSON.parse(read('history.json'))
const mode=process.argv[2]
assert(['--record','--gate','--render','--check'].includes(mode))
if(mode==='--record'||mode==='--gate'){
  const sample=await measure()
  if(mode==='--record'&&!rows.some(row=>row.version===sample.version))rows.push(sample)
  gate(sample,rows.at(-1))
  console.log(sample)
  if(process.env.GITHUB_STEP_SUMMARY){
    const report=['### @tubatek/ui '+sample.version+' · DataGrid and delivery budgets','',
      'Metric | Measured | Maximum','---|---:|---:',
      ...Object.entries(limits).map(([k,v])=>k+' | '+sample[k]+' | '+v),
      '', 'Loaded entry coverage '+sample.coverage+'% (minimum '+coverageFloor+'%).']
    appendFileSync(process.env.GITHUB_STEP_SUMMARY,report.join('\n')+'\n')
  }
}
const last=rows.at(-1)
assert.equal(last.version,JSON.parse(readFileSync('package.json')).uiVersion)
assert.equal(last.digest,readFileSync('.github/npm-release.sha256','utf8').split(' ')[0])
assert.equal(new Set(rows.map(r=>r.version)).size,rows.length)
for(const row of rows){
  assert(/^\d+\.\d+\.\d+$/.test(row.version))
  for(const key of Object.keys(limits))assert(Number.isFinite(row[key])&&row[key]>0)
}
function file(name,text){
  const bytes=text.trim()+'\n'
  if(mode==='--gate'||mode==='--check')assert.equal(read(name),bytes,'Stale dashboard file '+name)
  else writeFileSync(path+name,bytes)
}
file('history.json',JSON.stringify(rows,null,2))
function chart(name,title,metrics){
  const h=110+rows.length*44
  const width=810/metrics.length
  const svg=['<svg xmlns="http://www.w3.org/2000/svg" width="960" height="'+h+'" viewBox="0 0 960 '+h+'" font-family="Arial,sans-serif" font-size="15">',
    '<title>'+title+'</title><rect width="960" height="100%" fill="#101c32" rx="14"/>']
  function label(x,y,value,color='#eef5ff',size=15){
    svg.push('<text x="'+x+'" y="'+y+'" fill="'+color+'" font-size="'+size+'">'+value+'</text>')
  }
  label(24,34,title,'#ffffff',22)
  label(24,70,'Version','#b1c5df')
  rows.forEach((r,i)=>label(24,108+i*44,'v'+r.version))
  metrics.forEach(([key,caption,color],j)=>{
    const x=134+width*j
    label(x,70,caption,color)
    const max=Math.max(limits[key],...rows.map(r=>r[key]))
    rows.forEach((r,i)=>{
      const y=94+i*44
      svg.push('<rect x="'+x+'" y="'+y+'" width="'+(width-85)+'" height="17" rx="4" fill="#314561"/>')
      svg.push('<rect x="'+x+'" y="'+y+'" width="'+Math.round((width-85)*r[key]/max)+'" height="17" rx="4" fill="'+color+'"/>')
      label(x+width-75,y+14,r[key])
    })
  })
  file(name+'.svg',svg.join('\n')+'\n</svg>')
}
chart('performance','DataGrid  /  p95 latency · ms',[['cold','Page ready','#67e8d2'],['mount','Mount','#a8bfff'],['filter','Filter','#d3b4ff']])
chart('bundle','Browser delivery  /  bytes',[['jsBr','JS · Brotli','#67e8d2'],['cssBr','CSS · Brotli','#a8bfff'],['tgz','npm · tgz','#d3b4ff']])
for(const [id,title,value] of [['size','JS Brotli',last.jsBr+' B'],['latency','Grid p95',last.mount+' ms']]){
  file(id+'.svg','<svg xmlns="http://www.w3.org/2000/svg" width="144" height="22" role="img" aria-label="'+title+' '+value+'"><rect width="144" height="22" rx="4" fill="#20344f"/><path fill="#067664" d="M76 0h65q3 0 3 3v16q0 3-3 3H76z"/><g fill="white" font-family="Verdana,sans-serif" font-size="12" text-anchor="middle"><text x="38" y="15">'+title+'</text><text x="110" y="15">'+value+'</text></g></svg>')
}
function table(fields,labels){
  return ['Version | '+labels, '---|'+fields.map(()=>'---:').join('|'),
    ...rows.map(row=>[row.version,...fields.map(k=>row[k])].join(' | '))].join('\n')
}
file('README.md',[
  '# TubaTek UI quality dashboard',
  '**@tubatek/ui '+last.version+'** · [CI and security reports](https://github.com/tubatek/design-system/actions/workflows/npm-publish.yml) · [Snapshot data](history.json) · [Methodology](../quality.md)',
  'The bars show a share of the release budget. Each column starts at zero. Lower latency and smaller assets leave more headroom.',
  '## Performance',
  '![Grid latency against release budgets](performance.svg)',
  table(['cold','mount','filter','coverage'],'Page p95 ms | Mount p95 ms | Filter p95 ms | Grid scenario JS coverage %'),
  '1,000 synthetic invoices, up to 24 rendered rows. The mount interval is part of page readiness. Coverage is scoped to the loaded root JS during this scenario.',
  '## Bundle size',
  '![Compressed delivery sizes against release budgets](bundle.svg)',
  table(['js','jsGzip','jsBr','css','cssGzip','cssBr'],'JS B | gzip B | Brotli B | CSS B | gzip B | Brotli B'),
  table(['tar','tgz','tarBr'],'Package TAR B | npm tgz B | Estimated TAR Brotli B'),
  '## Release checks',
  'Maximum p95 times in ms · page '+limits.cold+' / mount '+limits.mount+' / filter '+limits.filter+'. Minimum scenario coverage '+coverageFloor+'%.',
  'Maximum raw, gzip and Brotli bytes · JS '+[limits.js,limits.jsGzip,limits.jsBr].join(' / ')+' · CSS '+[limits.css,limits.cssGzip,limits.cssBr].join(' / ')+' · npm tgz '+limits.tgz+'.',
  '## Other evidence',
  'Group | Where to look\n---|---\nSecurity | Gitleaks, dependency audit and release checksums in verify\nCode quality | Vue and TypeScript maintainability report in the job summary\nCompatibility | Node 22 and 24, packed consumer, framework adapters, Chromium, Firefox and WebKit\nReliability | Node coverage summary, browser tests, keyboard and accessibility checks',
  'The first snapshot was measured retrospectively against the reviewed 1.0.0 archive. Compare timings on similar hosts. Snapshot versions are review candidates until listed in [GitHub releases](https://github.com/tubatek/design-system/releases).'
].join('\n\n'))
