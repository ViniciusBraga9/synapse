import { resolve } from 'path'
import { defineConfig } from 'electron-vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  main: {
    build: {
      rollupOptions: {
        input: resolve('backend/index.js')
      }
    }
  },
  preload: {
    build: {
      rollupOptions: {
        input: resolve('preload/index.js')
      }
    }
  },
  renderer: {
    root: 'frontend',
    build: {
      rollupOptions: {
        input: resolve('frontend/index.html')
      }
    },
    resolve: {
      alias: {
        '@': resolve('frontend/src')
      }
    },
    plugins: [react()]
  }
})
