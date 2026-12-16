import { useLocation } from 'react-router-dom';
import { siteUrl } from '../data/seo';

// 페이지별 탭 제목·설명·주소. React 19는 컴포넌트 안의 <title>, <meta>, <link>를 자동으로 <head>에 넣습니다.
// index.html의 같은 태그는 기본값이고, main.jsx가 렌더링 전에 지워서 이 값만 남습니다.
// 같은 값을 빌드 때 scripts/seo-pages.mjs가 주소별 HTML에도 넣어 둡니다(문구는 src/data/seo.js).

export default function Seo({ title, description }) {
	const { pathname } = useLocation(); // basename(/web) 뒤의 경로: '/', '/projects' 등
	const url = siteUrl + pathname;
	return (
		<>
			<title>{title}</title>
			{description && <meta name="description" content={description} />}
			{description && <meta property="og:description" content={description} />}
			<meta property="og:title" content={title} />
			<link rel="canonical" href={url} />
			<meta property="og:url" content={url} />
		</>
	);
}
