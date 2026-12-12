import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://tailwindcss.com/docs/installation/using-vite
export default defineConfig({
  plugins: [tailwindcss(), react()],
})
