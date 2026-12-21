import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' keeps asset paths relative, so the build works on
// username.github.io/portfolio/, a custom domain, Netlify or Vercel alike.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
