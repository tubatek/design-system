import {defineConfig} from 'vite'
import vue from '@vitejs/plugin-vue'
export default defineConfig({
  root:'apps/lab',base:'./',plugins:[vue()],
  server:{host:'127.0.0.1',port:4186,strictPort:true},
  preview:{host:'127.0.0.1',port:4187,strictPort:true},
  build:{outDir:'../../dist/lab',emptyOutDir:true}
})
