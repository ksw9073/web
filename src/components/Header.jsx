import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { asset } from '../utils/asset';
import { initStickyHeader } from '../scripts/header';

const menus = [
	{ to: '/', label: '홈', en: 'Home', end: true },
	{ to: '/projects', label: '프로젝트', en: 'Projects' },
	{ to: '/profile', label: '프로필', en: 'Profile' },
];

// 메뉴가 열린 동안 Tab 키가 머무를 수 있는 요소(헤더의 로고·X 버튼 + 메뉴 안 링크)
const FOCUSABLE = '.hd-in a, .hd-in button, .side-menu a';

export default function Header() {
	const headerRef = useRef(null);
	const innerRef = useRef(null);
	const btnRef = useRef(null);
	const menuRef = useRef(null);
	const { pathname } = useLocation();
	const isHome = pathname === '/';
	// 모바일(767px 이하) 전체 메뉴 열림 상태. 데스크톱에서는 메뉴가 항상 보이므로 상태와 무관합니다.
	const [open, setOpen] = useState(false);
	// 닫은 뒤 햄버거 버튼으로 초점을 되돌릴지(페이지 이동·화면 확대로 닫힐 때는 되돌리지 않음)
	const refocus = useRef(false);

	// 스크롤 방향에 따라 고정 헤더를 보이고 숨깁니다.
	useEffect(() => initStickyHeader(innerRef.current), []);

	// 페이지를 옮기면 메뉴를 닫습니다.
	useEffect(() => setOpen(false), [pathname]);

	// 닫힌 뒤 햄버거 버튼으로 초점을 돌려놓습니다.
	// 빈 곳 클릭으로 닫힐 때는 브라우저가 마우스 누름 뒤에 초점을 body로 옮기므로, 그 다음 차례로 미룹니다.
	useEffect(() => {
		if (open || !refocus.current) return undefined;
		refocus.current = false;
		const id = window.setTimeout(() => btnRef.current?.focus(), 0);
		return () => window.clearTimeout(id);
	}, [open]);

	// 열려 있는 동안: 뒤 페이지 스크롤 잠금, 초점을 메뉴 안으로, Esc·바깥(빈 곳) 클릭·화면이 넓어질 때 닫기
	useEffect(() => {
		if (!open) return undefined;
		const html = document.documentElement;
		const body = document.body;
		const main = document.getElementById('main');
		const footer = document.querySelector('.site-footer');
		const y = window.scrollY;

		// 스크롤 잠금(iOS 사파리 대응으로 overflow 대신 body를 현재 위치에 고정)
		html.classList.add('menu-open');
		body.style.top = `-${y}px`;
		body.classList.add('is-locked');
		// 메뉴 뒤의 본문·푸터는 키보드와 화면 읽기에서 빠지게 합니다.
		if (main) main.inert = true;
		if (footer) footer.inert = true;
		// 첫 메뉴 링크로 초점을 옮깁니다.
		menuRef.current.querySelector('a').focus({ preventScroll: true });

		const closeAndFocus = () => {
			refocus.current = true;
			setOpen(false);
		};
		const onKey = (e) => {
			if (e.key === 'Escape') {
				closeAndFocus();
				return;
			}
			// Tab이 헤더와 메뉴 안에서만 돌게 합니다.
			if (e.key !== 'Tab') return;
			const items = [...headerRef.current.querySelectorAll(FOCUSABLE)];
			const first = items[0];
			const last = items[items.length - 1];
			if (e.shiftKey && document.activeElement === first) {
				e.preventDefault();
				last.focus();
			} else if (!e.shiftKey && document.activeElement === last) {
				e.preventDefault();
				first.focus();
			}
		};
		// 링크·버튼이 아닌 빈 곳을 누르면 닫습니다.
		const onDown = (e) => {
			if (!e.target.closest('a, button')) closeAndFocus();
		};
		const mq = window.matchMedia('(min-width: 768px)');
		const onWide = () => setOpen(false);
		document.addEventListener('keydown', onKey);
		document.addEventListener('pointerdown', onDown);
		mq.addEventListener('change', onWide);
		return () => {
			document.removeEventListener('keydown', onKey);
			document.removeEventListener('pointerdown', onDown);
			mq.removeEventListener('change', onWide);
			if (main) main.inert = false;
			if (footer) footer.inert = false;
			// 잠금을 풀고 원래 스크롤 위치로 되돌린 뒤에 menu-open을 뗍니다(header.js가 이 되돌림을 스크롤로 착각하지 않게).
			body.classList.remove('is-locked');
			body.style.top = '';
			window.scrollTo(0, y);
			html.classList.remove('menu-open');
		};
	}, [open]);

	return (
		<header className={`site-header${isHome ? ' is-home' : ''}`} ref={headerRef}>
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
						ref={btnRef}
						type="button"
						className={`menu-btn${open ? ' is-open' : ''}`}
						aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
						aria-expanded={open}
						aria-controls="side-menu"
						onClick={() => {
							if (open) refocus.current = true;
							setOpen((v) => !v);
						}}
					>
						<span className="menu-bar" aria-hidden="true" />
						<span className="menu-bar" aria-hidden="true" />
						<span className="menu-bar" aria-hidden="true" />
					</button>
					<nav className="gnb" aria-label="주 메뉴">
						{menus.map((m) => (
							<NavLink key={m.to} to={m.to} end={m.end}>
								{m.label}
							</NavLink>
						))}
					</nav>
				</div>
			</div>
			{/* 767px 이하에서만 쓰는 전체 메뉴. 닫혀 있으면 visibility: hidden이라 초점이 가지 않습니다. */}
			{/* 같은 페이지 링크(주소가 바뀌지 않음)를 눌러도 닫히도록 링크 클릭 때 닫습니다. */}
			<div
				id="side-menu"
				className={`side-menu${open ? ' is-open' : ''}`}
				ref={menuRef}
				onClick={(e) => e.target.closest('a') && setOpen(false)}
			>
				<nav className="mnav" aria-label="전체 메뉴">
					{menus.map((m) => (
						<NavLink key={m.to} to={m.to} end={m.end}>
							<span className="ko">{m.label}</span>
							<span className="en" lang="en">
								{m.en}
							</span>
						</NavLink>
					))}
				</nav>
				<div className="mfoot">
					<a className="mail" href="mailto:k_sw0703@naver.com">
						k_sw0703@naver.com
					</a>
					<div className="mbtns">
						<Link to="/projects" className="pri">
							전체 프로젝트 보기
						</Link>
						<a href="https://github.com/ksw9073">GitHub</a>
					</div>
					<p className="mcopy" lang="en">
						© 2026 Kim Sungwoo
					</p>
				</div>
			</div>
		</header>
	);
}
