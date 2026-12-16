// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests/',
  retries: 2,
  workers: 5,

 timeout: 30 *1000,

 expect:{
   timeout: 5000
 },

 reporter: 'html',
 projects: 
  
  [
    {
   name: 'safari',
   use: {
    actionTimeout: 10 * 1000,
    navigationTimeout: 30 * 1000,
    browserName:'webkit',
    headless: false,
    //...devices['Pixel 7'],
    //viewport: { width: 1366, height: 768 },
    ignoreHTTPSErrors: true,
    permissions:['geolocation'],
    screenshot: 'on', //on, off, only-on-failure
    video: 'retain-on-failure', //on,off, on-first-retry, retain-on-failure
    trace: 'retain-on-failure', // on/off/retain-on-failure options are used in it

     launchOptions: {
      args: ['--start-maximized'],
      
    },
  
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    },
  },

    {
name: 'chrome',
   use: {
    actionTimeout: 10 * 1000,
    navigationTimeout: 30 * 1000,
    browserName:'chromium',
    headless: false,
    viewport: null,
    screenshot: 'on',
    video: 'on',
    trace: 'retain-on-failure', // on/off/retain-on-failure options are used in it

     launchOptions: {
      args: ['--start-maximized'],
      
   
    },
   
  },
},

]

});

