import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { asset } from '../utils/asset';
import { initStickyHeader } from '../scripts/header';

const menus = [
	{ to: '/', label: '홈', end: true },
	{ to: '/projects', label: '프로젝트' },
	{ to: '/profile', label: '프로필' },
];

export default function Header() {
	const innerRef = useRef(null);
	const { pathname } = useLocation();
	const isHome = pathname === '/';
	// 모바일(767px 이하) 메뉴 열림 상태. 데스크톱에서는 메뉴가 항상 보이므로 상태와 무관합니다.
	const [open, setOpen] = useState(false);

	// 스크롤 방향에 따라 고정 헤더를 보이고 숨깁니다.
	useEffect(() => initStickyHeader(innerRef.current), []);

	// 페이지를 옮기면 메뉴를 닫습니다.
	useEffect(() => setOpen(false), [pathname]);

	// 열려 있는 동안: Esc, 바깥 클릭·터치, 스크롤, 화면이 넓어질 때 닫습니다.
	useEffect(() => {
		if (!open) return undefined;
		const close = () => setOpen(false);
		const startY = window.scrollY;
		const onKey = (e) => e.key === 'Escape' && close();
		const onDown = (e) => {
			if (!innerRef.current.contains(e.target)) close();
		};
		const onScroll = () => Math.abs(window.scrollY - startY) > 10 && close();
		const mq = window.matchMedia('(min-width: 768px)');
		document.addEventListener('keydown', onKey);
		document.addEventListener('pointerdown', onDown);
		window.addEventListener('scroll', onScroll, { passive: true });
		mq.addEventListener('change', close);
		return () => {
			document.removeEventListener('keydown', onKey);
			document.removeEventListener('pointerdown', onDown);
			window.removeEventListener('scroll', onScroll);
			mq.removeEventListener('change', close);
		};
	}, [open]);

	return (
		<header className={`site-header${isHome ? ' is-home' : ''}`}>
			<div className="hd-in" ref={innerRef}>
				<div className="wrap bar">
					<Link to="/" className="brand" aria-label="Kim Sungwoo 홈으로">
						<img src={asset('images/logo.png')} alt="" />
						<span className="brand-text">
							<span className="brand-name" lang="en">
								Kim Sungwoo
							</span>
							<span className="brand-role" lang="en">
								Web Publisher
							</span>
						</span>
					</Link>
					<button
						type="button"
						className={`menu-btn${open ? ' is-open' : ''}`}
						aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
						aria-expanded={open}
						aria-controls="gnb"
						onClick={() => setOpen((v) => !v)}
					>
						<span className="menu-bar" aria-hidden="true" />
						<span className="menu-bar" aria-hidden="true" />
						<span className="menu-bar" aria-hidden="true" />
					</button>
					<nav id="gnb" className={`gnb${open ? ' is-open' : ''}`} aria-label="주 메뉴" onClick={(e) => e.target.closest('a') && setOpen(false)}>
						{menus.map((m) => (
							<NavLink key={m.to} to={m.to} end={m.end}>
								{m.label}
							</NavLink>
						))}
					</nav>
				</div>
			</div>
		</header>
	);
}
