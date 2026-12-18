import Header from './Header';
import Footer from './Footer';
import Seo from './Seo';

// 키보드·화면 읽기 사용자가 반복되는 헤더를 건너뛰고 본문으로 바로 갈 수 있는 링크.
// 주소에 #이 붙지 않도록 기본 동작은 막고, 본문(main)으로 초점만 옮깁니다.
function skipToMain(event) {
	event.preventDefault();
	const main = document.getElementById('main');
	if (main) main.focus();
}

// 모든 페이지의 공통 틀. page는 페이지별 스타일 범위(클래스), title·description은 탭 제목과 검색·공유용 설명입니다.
// ref는 페이지 전체 영역이 필요한 스크립트(홈 스크롤 모션)에 넘겨줄 때 씁니다(React 19는 ref를 prop으로 받음).
// header, footer는 기본 true이고 false면 그리지 않습니다(404 페이지).
export default function Layout({ page, title, description, ref, header = true, footer = true, children }) {
	return (
		<div className={`page ${page}`} ref={ref}>
			<Seo title={title} description={description} />
			<a className="skip-link" href="#main" onClick={skipToMain}>
				본문 바로가기
			</a>
			{header && <Header />}
			<main id="main" tabIndex={-1}>
				{children}
			</main>
			{footer && <Footer />}
		</div>
	);
}
