import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Actions sets VITE_BASE_URL to /<repo-name>/ automatically.
// For local dev and 'username.github.io' repos, it defaults to '/'.
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_URL ?? '/',
})
