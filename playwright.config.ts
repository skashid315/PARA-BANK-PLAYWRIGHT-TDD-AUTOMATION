import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '.env') });

export default defineConfig({
    // Test directory
    testDir: './tests',

    // Run all tests in parallel (faster execution)
    fullyParallel: true,

    // Fail build on CI if test.only() found
    //forbidOnly: !!process.env.CI,

    // Retry failed tests (2 retries on CI, 1 locally)
    retries: process.env.CI ? 2 : 1,

    // Workers: 1 on CI (sequential), undefined = auto-detect locally
    workers: process.env.CI ? 1 : undefined,
    // Reporters: HTML + console output
    reporter: [
        ['html', {
            open: 'never',              // Don't auto-open browser
            outputFolder: 'playwright-report'
        }],
        ['list']                       // Console output
    ],

    use: {
        baseURL: process.env.BASE_URL || 'https://parabank.parasoft.com',
        trace: 'on-first-retry',
        screenshot: 'only-on-failure',
        headless: false,              // Set to true for headless mode
    },

    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] },
        },
    ],
})