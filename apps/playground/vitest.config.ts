import { fileURLToPath, URL } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vitest/config'

const coreIndex = fileURLToPath(new URL('../../packages/avatar-core/src/index.ts', import.meta.url))

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: [{ find: /^@theowlops\/rogue-avatar-core$/, replacement: coreIndex }]
  },
  test: {
    globals: true,
    environment: 'node',
    include: ['src/**/*.test.ts'],
    passWithNoTests: true
  }
})
