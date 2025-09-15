import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
     base: '/electrod-yazd/',
  plugins: [
    tailwindcss(),
  ],
})