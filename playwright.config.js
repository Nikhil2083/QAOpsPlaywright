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
  testMatch: '**/*.spec.js',
    retries: 0,
  workers: 5,

 timeout: 30 *1000,

 expect:{
   timeout: 5000
 },

 reporter: 'html',
    use: {
    actionTimeout: 10 * 1000,
    navigationTimeout: 30 * 1000,
    browserName:'chromium',
    headless: process.env.CI === 'true' || process.env.HEADLESS === 'true',
    viewport: process.env.CI === 'true' ? { width: 1280, height: 720 } : null,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure', // on/off/retain-on-failure options are used in it
    launchOptions: {
    args: ['--start-maximized'],
    },
  
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    },
   


});

