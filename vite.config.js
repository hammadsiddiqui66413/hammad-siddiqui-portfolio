import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages serves the site from /<repository-name>/.
// BASE_PATH is set by the deploy workflow; the fallback matches the expected repo name.
const PAGES_BASE = process.env.BASE_PATH || '/hammad-siddiqui-portfolio/'

export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? PAGES_BASE : '/',
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2020',
    cssCodeSplit: false,
  },
}))
