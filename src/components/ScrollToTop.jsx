import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

// 페이지를 옮기면 항상 맨 위에서 시작하도록 하고, 키보드·화면 읽기 사용자가 새 페이지임을 알 수 있게 본문으로 초점을 옮깁니다.
// 처음 접속할 때는 초점을 옮기지 않습니다.
export default function ScrollToTop() {
	const { pathname } = useLocation();
	const first = useRef(true);
	useEffect(() => {
		window.scrollTo(0, 0);
		if (first.current) {
			first.current = false;
			return;
		}
		const main = document.getElementById('main');
		if (main) main.focus({ preventScroll: true });
	}, [pathname]);
	return null;
}
