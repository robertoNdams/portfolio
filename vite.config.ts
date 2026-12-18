import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Relative URLs, so the build works at a domain root or in a sub-folder.
  base: './',
  // Three HTML pages: unknown URLs return a 404 instead of falling back to index.html.
  appType: 'mpa',
  plugins: [react()],
  build: {
    rolldownOptions: {
      input: ['index.html', 'landscape.html', 'terminal.html'],
    },
  },
})
