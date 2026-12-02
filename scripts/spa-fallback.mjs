// GitHub Pages에는 서버 라우팅이 없어서 /web/projects/finber 같은 주소로 바로 들어오면 404가 납니다.
// 404.html을 index.html과 같은 내용으로 두면 그 자리에서 React 앱이 열려 라우터가 주소를 처리합니다.
import { copyFileSync } from 'node:fs'

copyFileSync('dist/index.html', 'dist/404.html')
console.log('dist/404.html 생성')
