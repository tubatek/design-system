import vue from '@vitejs/plugin-vue'
export default {
 plugins:[vue()],
 build:{outDir:'dist/ui',lib:{entry:Object.fromEntries(['index','mfe','react','vue-adapter','elements'].map(key=>[key,'packages/ui/'+key+'.ts'])),formats:['es'],fileName:(_,key)=>key+'.js'},
  rolldownOptions:{external:['vue','react','react-dom','react-dom/client']}}
}
