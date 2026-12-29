import {defineConfig} from '@playwright/test'
const port=process.platform==='linux'?4188:4187
export default defineConfig({
 testDir:'tests',testMatch:'**/*.spec.mjs',workers:2,timeout:60000,
 use:{baseURL:'http://127.0.0.1:'+port},
 webServer:{command:'npm run preview -- --port '+port,url:'http://127.0.0.1:'+port},
 projects:['chromium','firefox','webkit'].map(browserName=>({name:browserName,use:{browserName}}))
})
