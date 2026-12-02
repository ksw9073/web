import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// 폰트는 npm의 pretendard 패키지에서 불러옵니다(외부 CDN 없이 빌드 결과에 포함).
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css'
import App from './App'
import './styles/global.css'

// index.html의 제목·설명·주소는 JS가 없는 환경(공유 미리보기 등)을 위한 기본값입니다.
// 페이지마다 React가 같은 태그를 새로 넣으므로, 중복되지 않게 기본값은 먼저 지웁니다.
document.head
  .querySelectorAll(
    'title, meta[name="description"], link[rel="canonical"], meta[property="og:title"], meta[property="og:description"], meta[property="og:url"]',
  )
  .forEach((el) => el.remove())

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
