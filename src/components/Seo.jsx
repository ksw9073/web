import { useLocation } from 'react-router-dom'

// 페이지별 탭 제목·설명·주소. React 19는 컴포넌트 안의 <title>, <meta>, <link>를 자동으로 <head>에 넣습니다.
// index.html의 같은 태그는 기본값이고, main.jsx가 렌더링 전에 지워서 이 값만 남습니다.
const SITE = 'https://ksw9073.github.io/web'

export default function Seo({ title, description }) {
  const { pathname } = useLocation() // basename(/web) 뒤의 경로: '/', '/projects' 등
  const url = SITE + pathname
  return (
    <>
      <title>{title}</title>
      {description && <meta name="description" content={description} />}
      {description && <meta property="og:description" content={description} />}
      <meta property="og:title" content={title} />
      <link rel="canonical" href={url} />
      <meta property="og:url" content={url} />
    </>
  )
}
