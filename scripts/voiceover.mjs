import {createServer} from 'node:http'
import {randomBytes} from 'node:crypto'
import {readFileSync,readdirSync} from 'node:fs'
import {isIPv4} from 'node:net'
import {extname} from 'node:path'

const ip=process.argv[2]??'127.0.0.1'
if(!isIPv4(ip)||! /^(127\.0\.0\.1$|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(ip))
 throw Error('Use loopback or one private LAN IPv4 address')
const prefix='/'+randomBytes(24).toString('hex')+'/'
const types={'.html':'text/html','.svg':'image/svg+xml','.js':'text/javascript','.css':'text/css','.json':'application/json'}
const files=new Map()
function add(path){
 for(const entry of readdirSync('dist/lab/'+path,{withFileTypes:true})){
  const key=path+entry.name
  if(entry.isDirectory())add(key+'/')
  else if(entry.isFile()&&Object.hasOwn(types,extname(key)))files.set(prefix+key,readFileSync('dist/lab/'+key))
 }
}
add('')
const server=createServer((req,res)=>{
 const key=req.url===prefix?prefix+'index.html':req.url
 if(req.method!=='GET'||!files.has(key)||req.headers.host!==ip+':4399'){
  res.writeHead(404).end()
  return
 }
 res.writeHead(200,{'Content-Type':types[extname(key)]+'; charset=utf-8','Cache-Control':'no-store',
  'Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY'})
 res.end(files.get(key))
})
server.listen(4399,ip,()=>{
 console.log('http://'+ip+':4399'+prefix+'#forms')
 setTimeout(()=>{server.close();server.closeAllConnections()},15*60*1000).unref()
})
