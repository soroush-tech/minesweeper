import { defineConfig } from 'vitest/config'
import path from 'path'
import { version } from './package.json'

export default defineConfig({
  // Read at build time, shown in the About window.
  define: { __APP_VERSION__: JSON.stringify(version) },
  test: {
    globals: true,
    environment: 'jsdom',
    // Node's built-in localStorage is undefined by default and hides jsdom's.
    execArgv: ['--no-experimental-webstorage'],
    setupFiles: ['./setup/tests/vitest-setup.ts'],
    coverage: {
      reporter: ['text', 'html', 'lcov'],
    },
  },
  resolve: {
    alias: {
      // Ensure your alias resolves to the correct module path
      msw: path.resolve(__dirname, 'node_modules/msw'),
    },
  },
})
