import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import ContactSection from '../components/ContactSection';
import { asset } from '../utils/asset';
import { projects } from '../data/projects';
import { initReveal } from '../scripts/reveal';
import '../styles/home.css';

// 대표 프로젝트 3개: 이름·퍼블리싱 비중·형태·기간·요약은 data/projects.js에서 가져오고, 기술만 여기서 정합니다.
const featured = [
	{
		slug: 'finber',
		tech: ['jQuery', 'Vimeo Player API', 'jQuery UI', 'Swiper'],
	},
	{
		slug: 'bluepharm',
		tech: ['jQuery', 'Chart.js', 'Swiper', 'jQuery UI'],
	},
	{
		slug: 'goodmade',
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

// 히어로 아래쪽 카드의 "구현 역량" 4가지(움직임은 CSS)
const abilities = [
	{ id: 'chart', name: '대시보드 차트', sub: 'Chart.js 커스텀' },
	{ id: 'timer', name: '인증 카운트다운', sub: '유효성 · 타이머' },
	{ id: 'slider', name: '카드 슬라이더', sub: 'Swiper · 드래그' },
	{ id: 'toast', name: '팝업 · 토스트', sub: '모달 · 알림' },
];

// 구현 역량 한 칸의 그림. 장식이라 스크린리더에는 읽히지 않게 합니다.
function AbilityDemo({ id }) {
	if (id === 'chart') {
		return (
			<div className="hb-chart">
				<i></i>
				<i></i>
				<i></i>
				<i></i>
				<i></i>
			</div>
		);
	}
	if (id === 'timer') {
		return (
			<div className="hb-timer">
				<div className="hb-digits">
					<div>
						{['02:00', '01:59', '01:58', '01:57', '01:56'].map((t) => (
							<span key={t}>{t}</span>
						))}
					</div>
				</div>
				<div className="hb-meter">
					<i></i>
				</div>
			</div>
		);
	}
	if (id === 'slider') {
		return (
			<>
				<div className="hb-slide-win">
					<div className="hb-slide-track">
						<i></i>
						<i></i>
						<i></i>
						<i></i>
					</div>
				</div>
				<span className="hb-slide-ring"></span>
			</>
		);
	}
	return (
		<>
			<span className="hb-line"></span>
			<span className="hb-line short"></span>
			<span className="hb-toast">저장되었습니다</span>
		</>
	);
}

// 첫 화면: 소개 카드 1장과 작업 카드 3장을 모자이크(벤토) 배치로 보여 줍니다.
function HeroSection() {
	return (
		<section className="hero-sec">
			<div className="wrap hero-bento rv-group">
				<div className="hb-card hb-intro rv">
					<p className="hb-label">WEB PUBLISHER</p>
					<h1 className="ht">
						<span className="ht-line">작은 디테일까지 고민하는</span>
						<span className="ht-line">
							<span className="ht-point">웹퍼블리셔</span> 김성우입니다.
						</span>
					</h1>
					<p className="hero-text">
						디자인과 기획서를 검토하며 사용성 측면의 개선점을 먼저 파악하고, 디자이너·기획자와 협의해
						보완합니다. 이 방식으로 쇼핑몰·B2B·핀테크 서비스의 반응형 화면과 인터랙션을 구현해 왔습니다.
					</p>
					<div className="btn-row hero-btns">
						<Link className="btn pri" to="/projects">
							전체 프로젝트 보기
						</Link>
						<a
							className="btn btn-icon"
							href="https://github.com/ksw9073"
							target="_blank"
							rel="noopener noreferrer"
							aria-label="GitHub (새 탭에서 열림)"
						>
							<GitHubIcon />
							GitHub
						</a>
					</div>
				</div>

				<div className="hb-card hb-screen rv">
					<p className="hb-label">화면 구축</p>
					<div aria-hidden="true" className="hb-devs">
						<i></i>
						<i></i>
						<i></i>
					</div>
					<p className="hb-title">
						반응형 · 적응형
						<span>PC · Tablet · Mobile</span>
					</p>
				</div>

				<div className="hb-card hb-motion rv">
					<p className="hb-label">인터랙션</p>
					<div aria-hidden="true" className="hb-hover-row">
						<span className="hb-hover">Hover</span>
						<span className="hb-track">
							<i></i>
						</span>
					</div>
					<p className="hb-title">
						hover · 스크롤 모션
						<span>팝업 · 슬라이더 · GSAP</span>
					</p>
				</div>

				<div className="hb-card hb-skills rv">
					<p className="hb-label">구현 역량</p>
					<div className="hb-tiles">
						{abilities.map((item) => (
							<div className="hb-tile" key={item.id}>
								<div aria-hidden="true" className="hb-demo">
									<AbilityDemo id={item.id} />
								</div>
								<p className="hb-tile-name">{item.name}</p>
								<p className="hb-tile-sub">{item.sub}</p>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}

// 대표 프로젝트 카드 한 개(3열 그리드). 이미지 위, 글 아래 순서입니다.
function FeaturedProject({ item }) {
	const p = projects.find((project) => project.slug === item.slug);
	return (
		<article className="pcard rv">
			<Link aria-label={`${p.name} 상세 보기`} className="fimg" to={`/projects/${p.slug}`}>
				<div className="frame">
					<div className="bar">
						<i></i>
						<i></i>
						<i></i>
					</div>
					<img alt={`${p.name} 화면`} decoding="async" loading="lazy" src={asset(p.thumb)} />
				</div>
			</Link>
			<div className="pbody">
				<div className="chips">
					<span className="chip">{p.share}</span>
					<span className="chip br">{p.form}</span>
				</div>
				<p className="pmeta muted">
					{/* 하나의 문자열로 넣어야 글자 사이 간격이 원래와 같습니다(글자 조각이 나뉘면 커닝이 달라짐). */}
					{`${p.companyName} · ${p.period}`}
				</p>
				<h3 className="ptitle">{p.name}</h3>
				<p className="pdesc">{p.summary}</p>
				<div className="ftech">
					{item.tech.map((t) => (
						<span key={t}>{t}</span>
					))}
				</div>
				<Link className="flink" to={`/projects/${p.slug}`} aria-label={`${p.name} 자세히 보기`}>
					자세히 보기 <span aria-hidden="true">→</span>
				</Link>
			</div>
		</article>
	);
}

// 대표 프로젝트 영역
function FeaturedSection() {
	return (
		<section className="feat-sec">
			<div className="wrap">
				<div className="sec-top feat-head">
					<div>
						<h2 className="sec-h">대표 프로젝트</h2>
					</div>
					<Link className="more" to="/projects">
						전체 프로젝트 7개 보기 <span aria-hidden="true">→</span>
					</Link>
				</div>
				<div className="pgrid rv-group">
					{featured.map((item) => (
						<FeaturedProject key={item.slug} item={item} />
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
		<section className="svc-sec">
			<div className="wrap">
				<div className="svc-head">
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
			<p className="tl-period muted">{item.period}</p>
			<h3 className="tl-company">
				{/* 회사명과 뒤 공백을 한 글자 덩어리로 두어야 원래와 같은 글자 간격으로 그려집니다. */}
				{`${item.company} `}
				<span className="tl-role muted">{item.role}</span>
			</h3>
			<p className="tl-text">{item.text}</p>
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
		<section className="career-sec">
			<div className="wrap two rv-group">
				<div className="panel rv">
					<div className="sec-top panel-top">
						<div>
							<h2 className="sec-h panel-h">경력</h2>
						</div>
						<Link className="more" to="/profile">
							프로필에서 자세히 보기 <span aria-hidden="true">→</span>
						</Link>
					</div>
					<div className="tl">
						{careers.map((item) => (
							<CareerItem key={item.company} item={item} />
						))}
					</div>
				</div>
				<div className="panel rv">
					<h2 className="sec-h panel-h">사용 기술</h2>
					{skillGroups.map((group) => (
						<TagGroup key={group.title} group={group} />
					))}
				</div>
			</div>
		</section>
	);
}

// 연락처 아래 버튼 줄(PDF 포트폴리오는 새 탭으로 엽니다)
function ContactButtons() {
	return (
		<div className="btn-row contact-btns">
			<a
				className="contact-btn"
				aria-label="PDF 포트폴리오 (새 탭에서 열림)"
				href={asset('pdf/portfolio.pdf')}
				target="_blank"
				rel="noopener noreferrer"
			>
				PDF 포트폴리오
			</a>
			<a className="contact-btn line" href="https://github.com/ksw9073">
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
