import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Project site lives under /PDDS/ on GitHub Pages.
  base: '/PDDS/',
  plugins: [react(), tailwindcss()],
})
