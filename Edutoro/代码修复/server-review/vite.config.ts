import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
  server: {
    proxy: {
      '/api/speaking-recordings': 'http://127.0.0.1:8787',
      '/api': 'http://127.0.0.1:8787',
    },
  },
})
