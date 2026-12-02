import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: 'e2e',
  use: { baseURL: 'http://localhost:4175/' },
  webServer: { command: 'npx vite preview --port 4175 --strictPort', port: 4175, reuseExistingServer: true },
})
