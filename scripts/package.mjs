import {readFileSync as read,writeFileSync as write} from 'node:fs'
const {version}=JSON.parse(read('package.json','utf8'))
write('dist/ui/package.json',JSON.stringify({
 name:'@tubatek/ui',version,private:true,license:'UNLICENSED',type:'module',
 peerDependencies:{vue:'^3.5.0',react:'^19', 'react-dom':'^19','@tubatek/mfe':'^1.0.0'},
 peerDependenciesMeta:Object.fromEntries(['vue','react','react-dom','@tubatek/mfe'].map(name=>[name,{optional:true}])),sideEffects:['*.css'],
 exports:{...Object.fromEntries(['mfe','react','vue-adapter','elements'].map(key=>['./'+key,{types:'./'+key+'.d.ts',import:'./'+key+'.js'}])),'.':{types:'./index.d.ts',import:'./index.js'},'./style.css':'./style.css'}
},null,2))
write('dist/ui/style.css',(read('dist/tokens/tokens.css','utf8')+read('packages/ui/style.css','utf8')).replaceAll('\r\n','\n'))
