import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// The playground is a client of the avatar core package, exactly like any
// chat app would be: it consumes `@theowlops/rogue-avatar-core` by name.
const coreIndex = fileURLToPath(new URL('../../packages/avatar-core/src/index.ts', import.meta.url))

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  server: { port: 5190 },
  resolve: {
    alias: [{ find: /^@theowlops\/rogue-avatar-core$/, replacement: coreIndex }]
  },
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        chat: fileURLToPath(new URL('./chat.html', import.meta.url)),
        party: fileURLToPath(new URL('./party.html', import.meta.url)),
        stage: fileURLToPath(new URL('./stage.html', import.meta.url)),
        characters: fileURLToPath(new URL('./characters.html', import.meta.url))
      }
    }
  }
})
