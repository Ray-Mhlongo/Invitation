import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Refer to this main Documentation - https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves this repository from /Invitation/; Vercel serves at /.
  base: process.env.GITHUB_ACTIONS === 'true' ? '/Invitation/' : '/',
})
