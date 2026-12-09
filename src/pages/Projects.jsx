import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { asset } from '../utils/asset';
import { companies, projects } from '../data/projects';
import { initProjectFilter } from '../scripts/filter';
import '../styles/projects.css';
import '../styles/projects.responsive.css';

// 회사별 프로젝트 개수(탭에 표시)
const count = (id) => (id === 'all' ? projects.length : projects.filter((p) => p.company === id).length);

// 회사 탭. 처음에는 '전체'가 선택된 상태로 그리고, 탭 전환은 scripts/filter.js가 맡습니다.
function FilterTabs() {
	return (
		<div role="group" aria-label="회사별 필터" className="tabs">
			{companies.map((c) => (
				<button
					key={c.id}
					type="button"
					data-filter={c.id}
					aria-pressed={c.id === 'all'}
					className={c.id === 'all' ? 'tab on' : 'tab'}
				>
					{`${c.name} ${count(c.id)}`}
				</button>
			))}
		</div>
	);
}

// 프로젝트 한 줄(번호, 미리보기, 이름·요약, 기간, 기여도)
function ProjectRow({ project, no }) {
	return (
		<Link className="row" to={`/projects/${project.slug}`} data-company={project.company}>
			<span className="mono c1 no">{String(no).padStart(2, '0')}</span>
			<img
				className="thumb"
				src={asset(project.thumb)}
				alt={`${project.name} 화면`}
				loading="lazy"
				decoding="async"
			/>
			<div className="info">
				<p className="mono meta">
					{project.companyName} · {project.form}
				</p>
				<h2 title={project.name}>{project.name}</h2>
				<p className="desc">{project.summary}</p>
			</div>
			<span className="mono c4 period">{project.period}</span>
			<span className="c5">
				<span className="chip">{project.share}</span>
			</span>
			<span className="go" aria-hidden="true">
				→
			</span>
		</Link>
	);
}

export default function Projects() {
	// jQuery는 이 영역 안에서만 동작합니다.
	const listRef = useRef(null);

	// 화면이 그려진 뒤 탭 필터를 연결하고, 페이지를 떠날 때 이벤트를 해제합니다.
	useEffect(() => initProjectFilter(listRef.current), []);

	return (
		<Layout
			page="page-projects"
			title="프로젝트 | 김성우"
			description={`블루엠텍과 퍼스트밸류에서 작업한 사이트 ${projects.length}개입니다.`}
		>
			<section className="list-sec">
				<div className="wrap" ref={listRef}>
					<p className="eyebrow">PROJECTS</p>
					<h1 className="title">프로젝트</h1>
					<p className="lead">
						블루엠텍과 퍼스트밸류에서 작업한 사이트 {projects.length}개입니다. 줄을 누르면 상세 내용을 볼 수
						있습니다.
					</p>

					<FilterTabs />

					<div className="head">
						<span>번호</span>
						<span>미리보기</span>
						<span>프로젝트</span>
						<span className="c4">기간</span>
						<span className="c5">기여도</span>
						<span></span>
					</div>
					{/* 7줄을 모두 그려 두고, filter.js가 data-company를 보고 숨기거나 보여 줍니다. */}
					{projects.map((p, i) => (
						<ProjectRow key={p.slug} project={p} no={i + 1} />
					))}
				</div>
			</section>
		</Layout>
	);
}
