import vue from '@vitejs/plugin-vue'
export default {
 plugins:[vue()],
 build:{outDir:'dist/ui',lib:{entry:'packages/ui/index.ts',formats:['es'],fileName:()=> 'index.js'},
  rolldownOptions:{external:['vue']}}
}
