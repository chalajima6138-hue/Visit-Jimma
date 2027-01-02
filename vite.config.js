import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // The PHP backend, started with: npm run api
  server: { proxy: { '/api': `http://localhost:${process.env.API_PORT || 8000}` } },
})
