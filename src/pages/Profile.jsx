import Layout from '../components/Layout';
import PageHero from '../components/PageHero';
import TechTags from '../components/TechTags';
import InfoIcon from '../components/InfoIcon';
import ContactSection from '../components/ContactSection';
import { asset } from '../utils/asset';
import { careers } from '../data/career';
import { getCareerProjects } from '../data/projects';
import { site } from '../data/site';
import '../styles/profile.css';
import '../styles/profile.responsive.css';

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
		period: '2017.12 ~ 2018.05',
		status: '수료',
	},
	{
		kind: '교육',
		school: '더조은컴퓨터아트학원',
		course: '웹 퍼블리싱 과정',
		detail: 'HTML5, CSS3, JavaScript, jQuery, Media Query 기반 반응형 웹 제작, Photoshop·Illustrator 활용',
		period: '2017.05 ~ 2017.11',
		status: '수료',
	},
	{
		kind: '학력',
		school: '한국패션실용전문학교',
		course: '패션비즈니스학과',
		period: '2014.03 ~ 2016.02',
		status: '졸업',
	},
];

// 학력 · 교육 아래 안내 박스
const siteNote = {
	title: '이 사이트에 대해',
	text: '컴포넌트 재사용과 매끄러운 페이지 전환을 위해 React로 구성했고, 시안과 구조는 직접 정한 뒤 구현은 Claude(AI)와 함께 진행했습니다.',
};

// 상단 소개: 제목, 소개 문단, 기본 정보 카드
function ProfileIntro() {
	return (
		<section className="p-intro">
			<div className="wrap">
				<PageHero
					eyebrow={site.role}
					breadcrumb={[{ to: '/', label: '홈' }, { label: '프로필' }]}
					title={`${site.name} · 웹퍼블리셔`}
					description="B2B 커머스, 핀테크 플랫폼, 기업 사이트의 반응형·적응형 화면을 만들고, 화면이 움직이는 데 필요한 JavaScript 기능까지 직접 개발했습니다. 블루엠텍에서는 블루팜코리아를 비롯한 자사·외주 서비스를, 퍼스트밸류에서는 3개 사이트의 프론트엔드를 혼자 맡았습니다."
					aside={<InfoCard />}
				/>
			</div>
		</section>
	);
}

// 기본 정보 카드(직무, 경력, 이메일)와 PDF 버튼 2개(이력서·포트폴리오, 둘 다 새 탭에서 열림)
function InfoCard() {
	return (
		<div className="card">
			<dl>
				<dt>직무</dt>
				<dd>{site.role}</dd>
				<dt>총 경력</dt>
				<dd>7년 11개월</dd>
				<dt>이메일</dt>
				<dd>
					<a href={`mailto:${site.email}`}>{site.email}</a>
				</dd>
			</dl>
			<div className="btns">
				<a
					className="btn pri"
					href={asset(site.resume)}
					target="_blank"
					rel="noopener noreferrer"
					aria-label="이력서 PDF (새 탭에서 열림)"
				>
					이력서 PDF
				</a>
				<a
					className="btn line"
					href={asset(site.portfolio)}
					target="_blank"
					rel="noopener noreferrer"
					aria-label="포트폴리오 PDF (새 탭에서 열림)"
				>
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

// 재직 기간에서 연도만: '2025.03 ~ 2026.06' → '2025 ~ 2026'
const toYears = (period) =>
	period
		.split('~')
		.map((part) => part.trim().slice(0, 4))
		.join(' ~ ');

// 경력 항목 한 개(회사 단위). 같은 마크업을 구간별 CSS로 배치
// 회사명 아래 부서·직급 줄 안에 기간(.per2)을 함께 둠
// 타임라인(768 이상): 연도 + 점, '기간 · 부서·직급' 순서
// 목록(767 이하): 회사 위 1px 선, '부서·직급 · 기간' 순서, 프로젝트 왼쪽 세로선 + 반원 마커
function CareerItem({ career }) {
	return (
		<div className="co">
			<span className="yr">{toYears(career.period)}</span>
			<div className="ch">
				<h3 className="cn">{career.company}</h3>
				<p className="role">
					{career.role}
					<span className="per2">{career.period}</span>
				</p>
			</div>
			<p className="sum">{career.summary}</p>
			<div className="pjs">
				{getCareerProjects(career).map((project) => (
					<CareerProject key={project.name} project={project} />
				))}
			</div>
			<div className="stk">
				<span>사용 기술</span>
				<TechTags className="tags" tags={career.tags} />
			</div>
		</div>
	);
}

// 경력 영역
function CareerSection() {
	return (
		<section className="sec">
			<div className="wrap">
				<h2 className="sec-h career-h">경력</h2>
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
		<div className="way-card">
			<span className="no">{way.no}</span>
			<h3>{way.title}</h3>
			<p>{way.text}</p>
		</div>
	);
}

// 일하는 방식 영역
function WaysSection() {
	return (
		<section className="sec sec-gray">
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
			<span className="per">
				{edu.period}
				<i>{edu.status}</i>
			</span>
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
				<div className="site-note">
					<InfoIcon />
					<div>
						<h3 className="site-note-h">{siteNote.title}</h3>
						<p className="site-note-p">{siteNote.text}</p>
					</div>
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
			<ContactSection />
		</Layout>
	);
}
