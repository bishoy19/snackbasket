import {defineConfig} from '@playwright/test';
export default defineConfig({testDir:'./tests',testMatch:'**/*.spec.mjs',workers:1,use:{baseURL:'http://127.0.0.1:3000',browserName:'chromium',launchOptions:{executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']}},webServer:{command:'npm run start',url:'http://127.0.0.1:3000',reuseExistingServer:true,timeout:120000},reporter:'list'});
