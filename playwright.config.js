// @ts-check
import { defineConfig, devices } from '@playwright/test';



/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  testMatch: '**/*.spec.js',
  retries: 0,
  timeout: 30 * 1000, // Playright Timeouts - 30 seconds by default
  expect: {
    timeout: 5000 // Expect - Assertion Timeouts
  },

  reporter: 'html',
  use: {
    browserName: 'chromium',
    headless: false,
    actionTimeout: 10 * 1000,
    navigationTimeout: 30 * 1000,
    screenshot: 'on',
    trace: 'retain-on-failure', //off, on
    //chromium for Chrome, firefox, webkit for Safari


  },

  /* Configure projects for major browsers */



});

module.exports = config;

