import { defineConfig, devices } from '@playwright/test';

// Builds the static site and serves it with `vite preview`. Point it at a deployed copy with E2E_BASE_URL.
export default defineConfig({
	testDir: 'e2e',
	testMatch: '**/*.e2e.ts',
	fullyParallel: true,
	forbidOnly: !!process.env.CI,
	retries: process.env.CI ? 1 : 0,
	reporter: process.env.CI ? 'line' : 'list',
	use: {
		baseURL: process.env.E2E_BASE_URL ?? 'http://localhost:4173',
		trace: 'retain-on-failure'
	},
	webServer: process.env.E2E_BASE_URL
		? undefined
		: {
				command: 'npm run build && npm run preview',
				port: 4173,
				reuseExistingServer: !process.env.CI
			},
	projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }]
});
