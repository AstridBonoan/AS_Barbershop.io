import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function normalizeBase(url: string | undefined) {
  if (!url || url === '/') return '/'
  const trimmed = url.replace(/^\/+/, '/').replace(/\/+$/, '')
  return `${trimmed}/`
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: normalizeBase(process.env.BASE_URL),
})
