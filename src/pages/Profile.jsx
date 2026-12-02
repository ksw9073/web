import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import ContactSection from '../components/ContactSection';
import '../styles/profile.css';

// 경력: 회사별로 기간, 직무, 요약, 맡은 프로젝트, 사용 기술
const careers = [
	{
		years: '2025 – 2026',
		company: '퍼스트밸류',
		role: '2025.03 – 2026.06 · ICT 연구원 · 매니저',
		summary:
			'핀테크 플랫폼 핀버, 굿즈 플랫폼 굿메이드, 기업 소개 사이트의 반응형 퍼블리싱과 UI 개발을 단독으로 맡았습니다.',
		projects: [
			{
				name: '핀버',
				period: '2025.04 – 2026.03',
				items: [
					'전체 페이지와 팝업 제작, 헤더·푸터·모달·토스트 공통 스크립트 구성',
					'약관 11종 시행일별 이력 셀렉트, 휴대폰·이메일 인증 UI',
					'마이리포트(판매 분석·시장 트렌드·마진율 계산기)와 어드민 홈 대시보드',
				],
			},
			{
				name: '굿메이드',
				period: '2025.09 – 2025.12',
				items: [
					'전체 페이지 퍼블리싱과 UI 개발',
					'이미지·영상이 함께 도는 메인 비주얼 슬라이더',
					'포트폴리오 이미지 슬라이드 팝업 등 공통 영역 구성',
				],
			},
			{
				name: '퍼스트밸류 기업소개',
				period: '2025.04 – 2025.05',
				items: ['국문·영문 기업 소개 사이트 제작'],
			},
		],
		tags: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', 'GSAP', 'Swiper', 'Chart.js', 'Vimeo Player API'],
	},
	{
		years: '2018 – 2025',
		company: '블루엠텍',
		role: '2018.09 – 2025.03 · ICT 부서 UX/UI팀 · 과장',
		summary:
			'전문의약품 B2B 쇼핑몰 블루팜코리아를 비롯한 자사·외주 웹 서비스의 퍼블리싱과 UI 개발, 기술 이슈 대응을 맡았습니다.',
		projects: [
			{
				name: '블루팜코리아',
				period: '2019.01 – 2025.03',
				items: [
					'4개 쇼핑몰의 로그인·메인·상품 상세·결제·마이페이지·기획전 등 페이지별 리뉴얼과 기능 추가',
					'은행 로고 대표 색상으로 만든 결제 카드 슬라이드 (PC·모바일)',
					'쇼츠 화면과 스크립트, Chart.js 실시간 대시보드',
				],
			},
			{
				name: '블루닥',
				period: '2023.10 – 2025.03',
				items: ['마이페이지 반응형과 스크립트 로직', '채용공고 상세, 쇼츠 반응형, 증명사진 업로드·크롭'],
			},
			{
				name: '블루엠텍 기업소개',
				period: '2023.03 – 2023.05',
				items: ['반응형 사이트 리뉴얼, GSAP ScrollTrigger 스크롤 모션'],
			},
			{
				name: '물류센터 랜딩',
				period: '2023.09',
				items: ['PC·모바일 적응형 랜딩 페이지 퍼블리싱'],
			},
			{
				name: '외주 사이트',
				period: '2018 – 2022',
				items: ['반응형·적응형 사이트, 랜딩·이벤트 페이지 퍼블리싱 전담'],
			},
		],
		tags: [
			'HTML5',
			'CSS3',
			'JavaScript',
			'jQuery',
			'jQuery UI',
			'GSAP ScrollTrigger',
			'Swiper',
			'Chart.js',
			'Cropper.js',
		],
	},
];

// 일하는 방식 6가지
const ways = [
	{
		no: '01',
		title: '사용자 입장에서 먼저 검토합니다',
		text: '디자인과 기획서를 보며 불편한 부분뿐 아니라 사용자가 헷갈리거나 오해할 수 있는 요소까지 여러 방향으로 찾아봅니다. 기능상 어쩔 수 없는 부분이 아니면 디자이너·기획자와 협의해 보완했습니다.',
	},
	{
		no: '02',
		title: '인터랙션은 작은 것까지 고민합니다',
		text: '버튼 hover부터 스크롤 모션, 팝업이 열리고 닫히는 순간까지 어떻게 움직여야 자연스러운지 고민합니다. 굿메이드 메인은 다른 창에 다녀와도 모션이 바로 다시 실행되게 했습니다.',
	},
	{
		no: '03',
		title: '요청받은 건 최대한 맞춰 구현합니다',
		text: '요청한 효과와 기능은 최대한 맞추고, 모르는 부분은 라이브러리와 참고 사이트를 찾아 구현했습니다. 검색으로 찾기 어려운 부분은 ChatGPT·Gemini를 적극적으로 활용해 방법을 찾았습니다.',
	},
	{
		no: '04',
		title: '개발에는 필요한 값만 넘깁니다',
		text: '화면 동작과 입력 검증은 UI에서 최대한 처리해, 개발에서는 필요한 값만 받아 연동할 수 있게 작업했습니다. 핀버 인증 화면도 유효성 검사, 버튼 활성화, 카운트다운까지 화면에서 처리했습니다.',
	},
	{
		no: '05',
		title: '반복되는 UI는 공통으로 만듭니다',
		text: '여러 페이지에서 쓰는 헤더·푸터, 팝업, 토스트는 공통 스크립트로 만들어 어느 페이지에서든 같은 방식으로 불러 쓰게 했습니다.',
	},
	{
		no: '06',
		title: 'QA는 끝까지 체크합니다',
		text: '블루팜코리아에서는 회사 내부에서 검수한 오류를 공유 시트로 받아 수정하고, 처리한 건을 하나씩 체크했습니다.',
	},
];

// 학력 · 교육
const educations = [
	{
		kind: '교육',
		school: 'SBS아카데미컴퓨터아트학원',
		course: '웹 프로그래밍 과정',
		detail: 'C언어, Java, DBMS, JSP 기반 웹 프로그래밍 기초',
		period: '2017.12 – 2018.05 · 수료',
	},
	{
		kind: '교육',
		school: '더조은컴퓨터아트학원',
		course: '웹 퍼블리싱 과정',
		detail: 'HTML5, CSS3, JavaScript, jQuery, Media Query 기반 반응형 웹 제작, Photoshop·Illustrator 활용',
		period: '2017.05 – 2017.11 · 수료',
	},
	{
		kind: '학력',
		school: '한국패션실용전문학교',
		course: '패션비즈니스학과',
		period: '2014.03 – 2016.02 · 졸업',
	},
];

// 상단 소개: 제목, 소개 문단, 기본 정보 카드
function ProfileIntro() {
	return (
		<section style={{ padding: '64px 0 64px' }}>
			<div className="wrap">
				<div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
					<p style={{ margin: '0', fontSize: '14px', fontWeight: '700', color: '#1353D8' }}>
						웹 퍼블리싱 · UI 개발
					</p>
					<nav
						aria-label="현재 위치"
						style={{ fontSize: '14px', color: '#6B717A', display: 'flex', gap: '8px' }}
					>
						<Link to="/">홈</Link>
						<span aria-hidden="true">/</span>
						<span style={{ color: '#111418' }}>프로필</span>
					</nav>
				</div>
				<div className="top" style={{ marginTop: '18px' }}>
					<div>
						<h1
							className="p-title"
							style={{ margin: '0', lineHeight: '1.3', fontWeight: '700', letterSpacing: '-0.03em' }}
						>
							김성우 · 웹퍼블리셔
						</h1>
						<p style={{ margin: '18px 0 0', fontSize: '18px', lineHeight: '1.75', color: '#3A3F47' }}>
							B2B 커머스, 핀테크 플랫폼, 기업 사이트의 반응형·적응형 화면을 만들고, 화면이 움직이는 데
							필요한 JavaScript 기능까지 직접 개발했습니다. 블루엠텍에서는 블루팜코리아를 비롯한 자사·외주
							서비스를, 퍼스트밸류에서는 3개 사이트의 프론트엔드를 혼자 맡았습니다.
						</p>
					</div>
					<InfoCard />
				</div>
			</div>
		</section>
	);
}

// 기본 정보 카드(직무, 경력, 이메일)와 PDF 버튼(아직 없어서 비활성)
function InfoCard() {
	return (
		<div className="card">
			<dl>
				<dt>직무</dt>
				<dd>웹 퍼블리싱 · UI 개발</dd>
				<dt>총 경력</dt>
				<dd>7년 11개월</dd>
				<dt>이메일</dt>
				<dd>
					<a href="mailto:k_sw0703@naver.com">k_sw0703@naver.com</a>
				</dd>
			</dl>
			<div className="btns">
				<a className="btn pri" aria-disabled="true">
					이력서 PDF
				</a>
				<a className="btn line" aria-disabled="true">
					포트폴리오 PDF
				</a>
			</div>
		</div>
	);
}

// 회사 안의 프로젝트 한 줄(이름·기간 + 한 일)
function CareerProject({ project }) {
	return (
		<div className="pj">
			<div className="pj-h">
				<b>{project.name}</b>
				<span>{project.period}</span>
			</div>
			<ul>
				{project.items.map((item) => (
					<li key={item}>{item}</li>
				))}
			</ul>
		</div>
	);
}

// 경력 타임라인 항목 한 개(회사 단위)
function CareerItem({ career }) {
	return (
		<div className="ti">
			<span className="yr">{career.years}</span>
			<h3>{career.company}</h3>
			<p className="role">{career.role}</p>
			<p className="sum">{career.summary}</p>
			<div className="pjs">
				{career.projects.map((project) => (
					<CareerProject key={project.name} project={project} />
				))}
			</div>
			<div className="stk">
				<span>사용 기술</span>
				<div className="tags">
					{career.tags.map((t) => (
						<span key={t}>{t}</span>
					))}
				</div>
			</div>
		</div>
	);
}

// 경력 영역
function CareerSection() {
	return (
		<section className="sec">
			<div className="wrap">
				<h2 className="sec-h" style={{ marginBottom: '48px' }}>
					경력
				</h2>
				<div className="tl">
					{careers.map((career) => (
						<CareerItem key={career.company} career={career} />
					))}
				</div>
			</div>
		</section>
	);
}

// 일하는 방식 카드 한 개
function WayCard({ way }) {
	return (
		<div style={{ background: '#FFFFFF' }}>
			<span className="no">{way.no}</span>
			<h3>{way.title}</h3>
			<p>{way.text}</p>
		</div>
	);
}

// 일하는 방식 영역
function WaysSection() {
	return (
		<section className="sec" style={{ background: '#F7F8FA' }}>
			<div className="wrap">
				<h2 className="sec-h">일하는 방식</h2>
				<div className="ways">
					{ways.map((way) => (
						<WayCard key={way.no} way={way} />
					))}
				</div>
			</div>
		</section>
	);
}

// 학력·교육 한 줄
function EducationItem({ edu }) {
	return (
		<div className="er">
			<span className="k">{edu.kind}</span>
			<div>
				<h3>{edu.school}</h3>
				<p className="sub">{edu.course}</p>
				{edu.detail && <p className="ed-c">{edu.detail}</p>}
			</div>
			<span className="per">{edu.period}</span>
		</div>
	);
}

// 학력 · 교육 영역
function EducationSection() {
	return (
		<section className="sec sec-last">
			<div className="wrap">
				<h2 className="sec-h">학력 · 교육</h2>
				<div className="erl">
					{educations.map((edu) => (
						<EducationItem key={edu.school} edu={edu} />
					))}
				</div>
			</div>
		</section>
	);
}

export default function Profile() {
	return (
		<Layout
			page="page-profile"
			title="프로필 | 김성우"
			description="B2B 커머스, 핀테크 플랫폼, 기업 사이트의 반응형·적응형 화면을 만들고, 화면이 움직이는 데 필요한 JavaScript 기능까지 직접 개발했습니다."
		>
			<ProfileIntro />
			<CareerSection />
			<WaysSection />
			<EducationSection />
			<ContactSection mailStyle={{ fontStyle: 'normal' }} />
		</Layout>
	);
}
