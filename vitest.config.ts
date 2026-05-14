import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './__tests__/setup-mocks.ts', // <-- Auto-load mocks for every test file globally
    server: {
      deps: {
        inline: ['next-intl'] // <-- CRITICAL: Forces Vitest to transform next-intl
      }
    }
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
