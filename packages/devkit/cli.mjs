import {cpSync,existsSync,lstatSync,mkdirSync,readFileSync,readdirSync,writeFileSync} from 'node:fs'
import {resolve,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {catalog,drift,suggest} from './engine.mjs'
const [command,...args]=process.argv.slice(2)
const root=fileURLToPath(new URL('../../',import.meta.url))
const read=path=>readFileSync(path,'utf8')
function create(dir){
 const ui=join(root,'dist/ui')
 if(!existsSync(join(ui,'package.json'))||JSON.parse(read(join(ui,'package.json'))).version!==catalog.version)
  throw Error('Run npm run build first')
 if(!existsSync(dir))mkdirSync(dir,{recursive:true})
 if(lstatSync(dir).isSymbolicLink()||readdirSync(dir).length)throw Error('Expected empty directory')
 const write=(name,data)=>writeFileSync(join(dir,name),data,{flag:'wx'})
 const {vue,vite,'@vitejs/plugin-vue':plugin}=JSON.parse(read(join(root,'package.json'))).devDependencies
 cpSync(ui,join(dir,'ui'),{recursive:true})
 write('package.json',JSON.stringify({name:'tt-starter',private:true,type:'module',scripts:{dev:'vite',build:'vite build'},dependencies:{vue},devDependencies:{vite,'@vitejs/plugin-vue':plugin}},null,2))
 write('index.html','<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>TubaTek</title><main id="app"></main><script type="module" src="./main.js"></script></html>')
 write('vite.config.mjs',`import vue from '@vitejs/plugin-vue'
import {fileURLToPath} from 'node:url'
const local=name=>fileURLToPath(new URL('./ui/'+name,import.meta.url))
export default {plugins:[vue()],resolve:{alias:{
 '@tubatek/ui/style.css':local('style.css'),
 '@tubatek/ui':local('index.js')
}}}
`)
 write('Example.vue',suggest('TtButton').code)
 write('main.js',`import {createApp,h,ref} from 'vue'
import Example from './Example.vue'
import {TtButton} from '@tubatek/ui'
import './ui/style.css'
const count=ref(0)
createApp({render:()=>[h(Example),h(TtButton,{onClick:()=>count.value++},()=> 'TubaTek · '+count.value)]}).mount('#app')
`)
 console.log('Run npm install and npm run build in',resolve(dir))
}
function check(path){
 const stat=lstatSync(path)
 if(stat.isSymbolicLink())throw Error('Symlink refused')
 if(stat.isDirectory()){
  for(const entry of readdirSync(path))if(!['dist','node_modules','.git'].includes(entry))check(join(path,entry))
 }else if(stat.isFile()&&/\.(vue|css|scss|html|[cm]?[jt]sx?)$/i.test(path)){
  const errors=drift(read(path))
  if(errors.length){console.error(path,errors.join(', '));process.exitCode=1}
 }
}
try{
 if(command==='create'&&args.length===1)create(args[0])
 else if(command==='check'&&args.length===1)check(args[0])
 else if(command==='suggest'){
  const result=suggest(args.join(' '))
  if(!result)throw Error('Specify one catalog component')
  console.log(result.code)
 }else throw Error('Usage: tt create <dir> | check <path> | suggest <request>')
}catch(error){console.error(error.message);process.exitCode=2}
