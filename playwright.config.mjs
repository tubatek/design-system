import {defineConfig} from '@playwright/test'
export default defineConfig({
 testDir:'tests',testMatch:'**/*.spec.mjs',workers:2,timeout:60000,
 use:{baseURL:'http://127.0.0.1:4187'},
 webServer:{command:'npm run preview',url:'http://127.0.0.1:4187'},
 projects:['chromium','firefox','webkit'].map(browserName=>({name:browserName,use:{browserName}}))
})
