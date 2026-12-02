import Header from './Header';
import Footer from './Footer';
import Seo from './Seo';

// 모든 페이지의 공통 틀. page는 페이지별 스타일 범위(클래스), title·description은 탭 제목과 검색·공유용 설명입니다.
// ref는 페이지 전체 영역이 필요한 스크립트(홈 스크롤 모션)에 넘겨줄 때 씁니다(React 19는 ref를 prop으로 받음).
export default function Layout({ page, title, description, ref, children }) {
	return (
		<div className={`page ${page}`} ref={ref}>
			<Seo title={title} description={description} />
			<Header />
			{children}
			<Footer />
		</div>
	);
}
