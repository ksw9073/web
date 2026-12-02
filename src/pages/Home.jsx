import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import CheckIcon from '../components/CheckIcon';
import ContactSection from '../components/ContactSection';
import { asset } from '../utils/asset';
import { projects } from '../data/projects';
import { initReveal } from '../scripts/reveal';
import '../styles/home.css';

// 대표 프로젝트 3개: 이름·기여도·형태·기간·요약은 data/projects.js에서 가져오고, 핵심 포인트와 기술만 여기서 정합니다.
const featured = [
	{
		slug: 'finber',
		points: [
			'핀버 소개 영상의 첫 로딩 처리',
			'약관 11종의 시행일별 이력 셀렉트',
			'빠른정산 현황 상세내역의 필터와 달력',
		],
		tech: ['jQuery', 'Vimeo Player API', 'jQuery UI', 'Swiper'],
	},
	{
		slug: 'bluepharm',
		points: [
			'은행 색상으로 만든 결제 카드 슬라이드',
			'끊기지 않는 실시간 대시보드',
			'세로로 넘겨 보는 쇼츠와 재생 제어',
		],
		tech: ['jQuery', 'Chart.js', 'Swiper', 'jQuery UI'],
	},
	{
		slug: 'goodmade',
		points: [
			'참고 사이트의 모션을 재현한 메인 비주얼',
			'다른 창에 다녀와도 멈추지 않는 메인 비주얼',
			'검색 결과·스크롤과 연동되는 카테고리 내비게이션',
		],
		tech: ['GSAP', 'Swiper', 'Vimeo Player API', 'jQuery'],
	},
];

// "이런 작업을 해 왔습니다" 카드 4개
const services = [
	{
		title: '반응형 · 적응형 퍼블리싱',
		text: '화면 폭에 따라 흐르는 반응형과 PC·모바일을 나눈 적응형을 사이트 성격에 맞게 작업합니다.',
		related: ['핀버', '블루닥', '물류센터 랜딩'],
	},
	{
		title: '인터랙션 · 모션',
		text: 'GSAP·Swiper로 메인 비주얼 전환과 스크롤 애니메이션을 구현합니다.',
		related: ['굿메이드', '블루엠텍 기업소개'],
	},
	{
		title: '공통 UI 스크립트',
		text: '모달·토스트, 헤더·푸터 include처럼 여러 페이지에서 함께 쓰는 기능을 만듭니다.',
		related: ['핀버'],
	},
	{
		title: '데이터 시각화',
		text: 'Chart.js로 실시간 그래프와 막대·선 복합 차트, 커스텀 툴팁을 만듭니다.',
		related: ['블루팜코리아', '핀버 어드민'],
	},
];

// 경력 요약(자세한 내용은 프로필 페이지)
const careers = [
	{
		period: '2025.03 – 2026.06',
		company: '퍼스트밸류',
		role: '프론트엔드 / 웹퍼블리셔',
		text: '퍼스트밸류 기업소개·핀버·굿메이드의 프론트엔드를 단독 제작',
	},
	{
		period: '2018.09 – 2025.03',
		company: '블루엠텍',
		role: 'ICT/UX/UI팀 · 과장',
		text: '블루팜코리아 등 쇼핑몰 4곳의 리뉴얼·운영, 블루닥과 자사·외주 사이트 퍼블리싱',
	},
];

// 사용 기술 묶음
const skillGroups = [
	{ title: 'Skills', tags: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'jQuery'] },
	{
		title: 'Libraries · API',
		tags: [
			'GSAP',
			'Swiper',
			'Chart.js',
			'Cropper.js',
			'jQuery UI',
			'Vimeo Player API',
			'IntersectionObserver',
			'FileReader',
			'다음 우편번호 API',
		],
	},
	{
		title: 'Tools',
		tools: true,
		tags: ['VS Code', 'IntelliJ IDEA', 'Figma', 'Photoshop', 'Illustrator', 'Git / GitHub', 'Fork', 'FileZilla'],
	},
];

// GitHub 로고 아이콘
function GitHubIcon() {
	return (
		<svg aria-hidden="true" fill="currentColor" height="18" viewBox="0 0 24 24" width="18">
			<path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.870-1.37-3.87-1.37-.52-1.33-1.28-1.690-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.770 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"></path>
		</svg>
	);
}

// 히어로 오른쪽 반응형 시연(창 폭이 바뀌며 PC·Tablet·Mobile 배치로 바뀌는 와이어프레임, 움직임은 CSS)
function ResponsiveDemo() {
	return (
		<div aria-hidden="true" className="stage rv">
			<span className="sz">
				<b>PC</b>
				<b>Tablet</b>
				<b>Mobile</b>
			</span>
			<div className="demo">
				<div className="bar">
					<i></i>
					<i></i>
					<i></i>
				</div>
				<div className="wf">
					<div className="nav">
						<span className="logo"></span>
						<span className="menu">
							<i></i>
							<i></i>
							<i></i>
						</span>
						<span className="burger"></span>
					</div>
					<div className="vis">
						<i></i>
						<i></i>
					</div>
					<div className="cards">
						{[1, 2, 3].map((n) => (
							<div className="card" key={n}>
								<div className="im"></div>
								<div>
									<i></i>
									<i></i>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}

// 첫 화면: 소개 문구, 버튼, 반응형 시연
function HeroSection() {
	return (
		<section style={{ padding: '96px 0 104px', background: 'linear-gradient(180deg, #F6F8FC 0%, #FFFFFF 100%)' }}>
			<div className="wrap hero2 rv-group">
				<div className="hero-in">
					<h1 className="ht rv">
						사용자 입장에서 한 번 더 고민하는
						<br />
						<span style={{ color: '#1353D8' }}>웹퍼블리셔</span> 김성우입니다.
					</h1>
					<p
						className="rv"
						style={{
							margin: '32px 0 0',
							fontSize: '18px',
							lineHeight: '1.75',
							color: '#3A3F47',
							maxWidth: '640px',
						}}
					>
						쇼핑몰, B2B 플랫폼, 핀테크 서비스의 화면을 8년 가까이 만들어 왔습니다. 디자인과 기획서를 보며
						사용자가 불편할 부분을 먼저 찾고, 디자이너·기획자와 협의해 보완합니다.
					</p>
					<div className="rv" style={{ marginTop: '36px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
						<Link className="btn pri" to="/projects">
							전체 프로젝트 보기
						</Link>
						<a className="btn" href="https://github.com/ksw9073" style={{ gap: '8px' }}>
							<GitHubIcon />
							GitHub
						</a>
					</div>
				</div>
				<ResponsiveDemo />
			</div>
		</section>
	);
}

// 대표 프로젝트 카드 한 개. reverse면 이미지가 오른쪽에 옵니다.
function FeaturedProject({ item, reverse }) {
	const p = projects.find((project) => project.slug === item.slug);
	return (
		<article className={reverse ? 'feat rev rv' : 'feat rv'}>
			<Link aria-label={`${p.name} 상세 보기`} className="fimg" to={`/projects/${p.slug}`}>
				<div className="frame">
					<div className="bar">
						<i></i>
						<i></i>
						<i></i>
					</div>
					<img alt={`${p.name} 화면`} src={asset(p.thumb)} />
				</div>
			</Link>
			<div style={{ minWidth: '0' }}>
				<div style={{ display: 'flex', gap: '6px' }}>
					<span className="chip">{p.share}</span>
					<span className="chip br">{p.form}</span>
				</div>
				<p style={{ margin: '14px 0 0', fontSize: '14px', color: '#6B717A' }}>
					{/* 하나의 문자열로 넣어야 글자 사이 간격이 원래와 같습니다(글자 조각이 나뉘면 커닝이 달라짐). */}
					{`${p.companyName} · ${p.period}`}
				</p>
				<h3
					style={{
						margin: '6px 0 0',
						fontSize: '30px',
						fontWeight: '700',
						letterSpacing: '-0.02em',
						wordBreak: 'keep-all',
					}}
				>
					{p.name}
				</h3>
				<p style={{ margin: '12px 0 0', fontSize: '16px', lineHeight: '1.75', color: '#3A3F47' }}>
					{p.summary}
				</p>
				<ul className="points">
					{item.points.map((point) => (
						<li key={point}>
							<CheckIcon size="18" strokeWidth="2.4" />
							{point}
						</li>
					))}
				</ul>
				<div className="ftech">
					{item.tech.map((t) => (
						<span key={t}>{t}</span>
					))}
				</div>
				<Link className="flink" to={`/projects/${p.slug}`}>
					자세히 보기 →
				</Link>
			</div>
		</article>
	);
}

// 대표 프로젝트 영역
function FeaturedSection() {
	return (
		<section style={{ padding: '96px 0 112px' }}>
			<div className="wrap">
				<div
					style={{
						display: 'flex',
						flexWrap: 'wrap',
						alignItems: 'flex-end',
						justifyContent: 'space-between',
						gap: '16px',
						marginBottom: '56px',
					}}
				>
					<div>
						<h2 className="sec-h">대표 프로젝트</h2>
					</div>
					<Link className="more" to="/projects">
						전체 프로젝트 7개 보기 →
					</Link>
				</div>
				<div className="feat-list rv-group">
					{featured.map((item, i) => (
						<FeaturedProject key={item.slug} item={item} reverse={i % 2 === 1} />
					))}
				</div>
			</div>
		</section>
	);
}

// 작업 분야 카드 한 개
function ServiceCard({ item }) {
	return (
		<div className="svc-card rv">
			<h3>{item.title}</h3>
			<p>{item.text}</p>
			<div className="rel">
				{item.related.map((r) => (
					<span key={r}>{r}</span>
				))}
			</div>
		</div>
	);
}

// "이런 작업을 해 왔습니다" 영역
function ServiceSection() {
	return (
		<section style={{ padding: '104px 0', background: '#F6F7F9' }}>
			<div className="wrap">
				<div style={{ marginBottom: '40px' }}>
					<h2 className="sec-h">이런 작업을 해 왔습니다</h2>
				</div>
				<div className="svc rv-group">
					{services.map((item) => (
						<ServiceCard key={item.title} item={item} />
					))}
				</div>
			</div>
		</section>
	);
}

// 경력 타임라인 항목 한 개
function CareerItem({ item }) {
	return (
		<div className="tl-item">
			<p style={{ margin: '0', fontSize: '13px', color: '#6B717A' }}>{item.period}</p>
			<h3 style={{ margin: '6px 0 0', fontSize: '19px', fontWeight: '700' }}>
				{/* 회사명과 뒤 공백을 한 글자 덩어리로 두어야 원래와 같은 글자 간격으로 그려집니다. */}
				{`${item.company} `}
				<span style={{ fontSize: '14px', fontWeight: '500', color: '#6B717A' }}>{item.role}</span>
			</h3>
			<p
				style={{
					margin: '8px 0 0',
					fontSize: '15px',
					lineHeight: '1.7',
					color: '#3A3F47',
					wordBreak: 'keep-all',
				}}
			>
				{item.text}
			</p>
		</div>
	);
}

// 기술 태그 묶음(제목 + 태그 목록)
function TagGroup({ group }) {
	return (
		<>
			<h3 className="tags-h">{group.title}</h3>
			<div className={group.tools ? 'tags tools' : 'tags'}>
				{group.tags.map((t) => (
					<span key={t}>{t}</span>
				))}
			</div>
		</>
	);
}

// 경력 · 사용 기술 두 칸 영역
function CareerSkillSection() {
	return (
		<section style={{ padding: '104px 0' }}>
			<div className="wrap two rv-group">
				<div className="panel rv">
					<div
						style={{
							display: 'flex',
							flexWrap: 'wrap',
							alignItems: 'flex-end',
							justifyContent: 'space-between',
							gap: '8px 16px',
						}}
					>
						<div>
							<h2 className="sec-h" style={{ fontSize: '26px' }}>
								경력
							</h2>
						</div>
						<Link className="more" to="/profile">
							프로필에서 자세히 보기 →
						</Link>
					</div>
					<div className="tl">
						{careers.map((item) => (
							<CareerItem key={item.company} item={item} />
						))}
					</div>
				</div>
				<div className="panel rv">
					<h2 className="sec-h" style={{ fontSize: '26px' }}>
						사용 기술
					</h2>
					{skillGroups.map((group) => (
						<TagGroup key={group.title} group={group} />
					))}
				</div>
			</div>
		</section>
	);
}

// 연락처 아래 버튼 줄(PDF는 아직 없어서 비활성)
function ContactButtons() {
	return (
		<div style={{ marginTop: '48px', display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '10px' }}>
			<a
				aria-disabled="true"
				style={{
					height: '46px',
					padding: '0 20px',
					borderRadius: '8px',
					background: '#FFFFFF',
					color: '#111418',
					display: 'inline-flex',
					alignItems: 'center',
					fontSize: '15px',
					fontWeight: '500',
					opacity: 0.45,
					cursor: 'not-allowed',
					pointerEvents: 'none',
				}}
			>
				PDF 포트폴리오
			</a>
			<a
				href="https://github.com/ksw9073"
				style={{
					height: '46px',
					padding: '0 20px',
					borderRadius: '8px',
					border: '1px solid rgba(255,255,255,0.4)',
					color: '#FFFFFF',
					display: 'inline-flex',
					alignItems: 'center',
					fontSize: '15px',
					fontWeight: '500',
				}}
			>
				GitHub
			</a>
		</div>
	);
}

export default function Home() {
	const pageRef = useRef(null);

	// 스크롤 등장 모션 연결(.rv 요소). 페이지를 떠나면 정리 함수가 관찰을 멈춥니다.
	useEffect(() => initReveal(pageRef.current), []);

	return (
		<Layout
			ref={pageRef}
			page="page-home"
			title="김성우 | 웹퍼블리셔 포트폴리오"
			description="쇼핑몰, B2B 플랫폼, 핀테크 서비스의 반응형·적응형 화면과 UI 개발을 해 온 웹퍼블리셔 김성우의 포트폴리오입니다."
		>
			<HeroSection />
			<FeaturedSection />
			<ServiceSection />
			<CareerSkillSection />
			<ContactSection>
				<ContactButtons />
			</ContactSection>
		</Layout>
	);
}
