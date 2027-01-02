
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30 * 1000, // 30 seconds timeout
  expect: {
    timeout: 5000, // explicit for assertion timeout
  },
  reporter: 'html',
    
  use: {
    actionTimeout: 10 * 1000,
    navigationTimeout: 30 * 1000,
    headless: true,
    screenshot: "only-on-failure",
    trace: "retain-on-failure", //off, on
    launchOptions: {
      slowMo: 300, // Pauses .5 second between each action
    },
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
       
        },
      },
  ],
});