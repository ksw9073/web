import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// 페이지를 옮기면 항상 맨 위에서 시작하도록 합니다.
export default function ScrollToTop() {
	const { pathname } = useLocation();
	useEffect(() => {
		window.scrollTo(0, 0);
	}, [pathname]);
	return null;
}
