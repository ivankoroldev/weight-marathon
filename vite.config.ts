import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { progressApi } from './server/progressApi.ts'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), progressApi()],
  server: {
    // Файл прогресу змінюється з кожною відміткою, перезавантажувати через нього сторінку не треба.
    watch: { ignored: ['**/data/**'] },
  },
})
