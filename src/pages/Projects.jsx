import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import PageHero from '../components/PageHero';
import { asset } from '../utils/asset';
import { getCompanies, getProjects } from '../data/projects';
import { initProjectFilter } from '../scripts/filter';
import '../styles/projects.css';
import '../styles/projects.responsive.css';

// 회사별 프로젝트 개수(탭에 표시)
const count = (id) => getProjects({ company: id }).length;
const projects = getProjects();

// 회사 탭. 처음에는 '전체'가 선택된 상태로 그리고, 탭 전환은 scripts/filter.js가 맡습니다.
function FilterTabs() {
	return (
		<div role="group" aria-label="회사별 필터" className="tabs">
			{getCompanies().map((c) => (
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

// 프로젝트 한 줄(썸네일, 마크, 회사·기간, 이름, 소개문). 줄 전체가 링크 하나입니다.
function ProjectRow({ project }) {
	return (
		<Link className="row" to={`/projects/${project.slug}`} data-company={project.company}>
			<img
				className="thumb"
				src={asset(project.thumb)}
				alt={`${project.name} 화면`}
				loading="lazy"
				decoding="async"
			/>
			<div className="chips">
				<span className="chip">{`기여도 ${project.share}%`}</span>
				<span className="chip br">{project.form}</span>
			</div>
			<div className="info">
				{/* 하나의 문자열로 넣어야 글자 사이 간격이 홈 카드와 같습니다. */}
				<p className="meta">{`${project.companyName} · ${project.period}`}</p>
				<h2>{project.name}</h2>
				<p className="desc">{project.intro}</p>
			</div>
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
					<PageHero
						eyebrow="PROJECTS"
						title="프로젝트"
						description={`블루엠텍과 퍼스트밸류에서 작업한 사이트 ${projects.length}개입니다. 줄을 누르면 상세 내용을 볼 수 있습니다.`}
					/>

					<FilterTabs />

					{/* 7줄을 모두 그려 두고, filter.js가 data-company를 보고 숨기거나 보여 줍니다. */}
					<div className="list">
						{projects.map((p) => (
							<ProjectRow key={p.slug} project={p} />
						))}
					</div>
				</div>
			</section>
		</Layout>
	);
}
