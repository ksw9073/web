import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages(ksw9073.github.io/web/)에 올리므로 base를 저장소 이름으로 둡니다.
export default defineConfig({
  base: '/web/',
  plugins: [react()],
})
