import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// 배포 경로. 기본은 GitHub Pages(ksw9073.github.io/web/)라 저장소 이름 '/web/'이고,
// Vercel 미리보기는 도메인 루트에서 열리므로 '/'를 씁니다(Vercel 빌드에는 VERCEL 환경변수가 있음).
export default defineConfig({
  base: process.env.VERCEL ? '/' : '/web/',
  plugins: [react()],
})
