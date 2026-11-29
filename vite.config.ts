import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import svgr from 'vite-plugin-svgr'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), svgr()],
  server: {
    // Evita CORS em desenvolvimento: /api/* é encaminhado para o backend.
    proxy: {
      '/api': 'http://localhost:8080',
    },
  },
})
