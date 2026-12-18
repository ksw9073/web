import { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import Layout from '../components/Layout';
import PageHero from '../components/PageHero';
import TechTags from '../components/TechTags';
import NotFound from './NotFound';
import { asset } from '../utils/asset';
import { getAdjacent, getProjectBySlug } from '../data/projects';
import { detailSeo } from '../data/seo';
import { initTagFold } from '../scripts/fold';
import '../styles/detail.css';
import '../styles/detail.responsive.css';

// 상단: 회사명, 현재 위치, 제목, 소개, 대표 이미지, 사이트 안내
function DetailHero({ p }) {
	return (
		<section className="hero">
			<div className="wrap">
				<PageHero
					eyebrow={p.companyName}
					breadcrumb={[{ to: '/projects', label: '프로젝트' }, { label: p.shortName }]}
					title={p.name}
					description={p.intro}
				/>
				<div className="hero-img-box">
					<img className="thumb" src={asset(p.thumb)} alt={p.heroAlt} />
				</div>
				{p.siteNotes.length > 0 && (
					<div className="site-note">
						<b>
							<span className="ico" aria-hidden="true">
								i
							</span>
							사이트 안내
						</b>
						<ul>
							{p.siteNotes.map((n) => (
								<li key={n}>{n}</li>
							))}
						</ul>
					</div>
				)}
			</div>
		</section>
	);
}

// 사이드 정보의 Skills / Tools 태그. 처음엔 한 줄만 보이고, 펼치고 접는 동작은 scripts/fold.js가 맡습니다.
function TagFold({ item }) {
	const id = `fold-${item.label.toLowerCase()}`;
	return (
		<div className="fold">
			<dt>
				{item.label}{' '}
				<button type="button" className="fold-btn" aria-expanded="false" aria-controls={id}>
					{/* 화면 읽기 프로그램에는 "Skills 더보기"처럼 무엇을 펼치는지 함께 읽어 줍니다. */}
					<span className="sr-only">{item.label} </span>
					<span className="fold-txt">더보기</span>
					<svg
						width="10"
						height="10"
						viewBox="0 0 10 10"
						aria-hidden="true"
						fill="none"
						stroke="currentColor"
						strokeWidth="1.6"
						strokeLinecap="round"
						strokeLinejoin="round"
					>
						<path d="M2 3.5 5 6.5 8 3.5" />
					</svg>
				</button>
			</dt>
			<TechTags as="dd" id={id} className={item.tools ? 'tags tools' : 'tags'} tags={item.tags} />
		</div>
	);
}

// 사이드 정보 한 항목(회사, 기간 등)
function SideItem({ item }) {
	// '퍼블 3'처럼 강조할 부분만 색을 바꿉니다.
	const parts = item.highlight ? item.value.split(item.highlight) : [item.value];
	return (
		<div>
			<dt>{item.label}</dt>
			<dd>
				{parts[0]}
				{item.highlight && <span className="hl">{item.highlight}</span>}
				{parts[1]}
			</dd>
		</div>
	);
}

// 사이드 기본 정보와 Skills·Tools 태그 묶음. 값은 모두 프로젝트 데이터에서 만듭니다.
const facts = (p) => [
	{ label: '회사', value: p.companyName },
	{ label: '기간', value: p.period },
	{ label: '형태', value: p.formDetail ?? p.form },
	{ label: '역할', value: p.role },
	{ label: '팀 구성', value: p.team.text, highlight: p.team.highlight },
	{ label: '기여도', value: `퍼블리싱 ${p.share}%` },
];
const tagGroups = (p) => [
	{ label: 'Skills', tags: p.skills, tools: false },
	{ label: 'Tools', tags: p.tools, tools: true },
];

// 담당 범위 묶음 한 개(제목 + 목록)
function ScopeGroup({ group }) {
	return (
		<div className="scope-g">
			{group.title && <h3 className="mono scope-title">{group.title}</h3>}
			<ul>
				{group.items.map((it) => (
					<li key={it}>{it}</li>
				))}
			</ul>
		</div>
	);
}

// 핵심 구현 한 건(번호, 범위·기술, 제목, 상황, 구현)
function CaseItem({ c }) {
	return (
		<article className="case">
			<span className="no" aria-hidden="true">
				{c.no}
			</span>
			<div>
				<p className="case-meta">
					<span className="badge">{c.scope}</span>
					<span className="mono case-tech">{c.tech}</span>
				</p>
				<h3>{c.title}</h3>
				<dl>
					<dt>상황</dt>
					<dd>{c.why}</dd>
					<dt>구현</dt>
					<dd className="how">{c.how}</dd>
				</dl>
			</div>
		</article>
	);
}

// 이전 / 다음 프로젝트 카드와 목록 링크
function PrevNext({ prev, next }) {
	return (
		<nav aria-label="프로젝트 이동" className="pn">
			<div className="pn-grid">
				{prev ? (
					<Link to={`/projects/${prev.slug}`} className="pn-card prev">
						<span className="lb">
							<span className="pn-ar" aria-hidden="true">
								↑
							</span>
							<span className="pn-ah" aria-hidden="true">
								←{' '}
							</span>
							이전 <span className="pn-word">프로젝트</span>
						</span>
						<span className="tt">{prev.name}</span>
					</Link>
				) : (
					<div className="pn-card prev is-off" aria-disabled="true">
						<span className="lb">
							<span className="pn-ar" aria-hidden="true">
								↑
							</span>
							<span className="pn-ah" aria-hidden="true">
								←{' '}
							</span>
							이전 <span className="pn-word">프로젝트</span>
						</span>
						<span className="tt">등록된 이전 프로젝트가 없습니다</span>
					</div>
				)}
				{next ? (
					<Link to={`/projects/${next.slug}`} className="pn-card next">
						<span className="lb">
							<span className="pn-ar" aria-hidden="true">
								↓
							</span>
							다음 <span className="pn-word">프로젝트</span>
							<span className="pn-ah" aria-hidden="true">
								{' '}
								→
							</span>
						</span>
						<span className="tt">{next.name}</span>
					</Link>
				) : (
					<div className="pn-card next is-off" aria-disabled="true">
						<span className="lb">
							<span className="pn-ar" aria-hidden="true">
								↓
							</span>
							다음 <span className="pn-word">프로젝트</span>
							<span className="pn-ah" aria-hidden="true">
								{' '}
								→
							</span>
						</span>
						<span className="tt">등록된 다음 프로젝트가 없습니다</span>
					</div>
				)}
			</div>
			<div className="pn-list">
				<Link to="/projects" className="sub-link">
					<svg
						width="14"
						height="14"
						viewBox="0 0 14 14"
						aria-hidden="true"
						fill="none"
						stroke="currentColor"
						strokeWidth="1.6"
						strokeLinecap="round"
					>
						<circle cx="2.2" cy="3.5" r="0.6" fill="currentColor" />
						<circle cx="2.2" cy="7" r="0.6" fill="currentColor" />
						<circle cx="2.2" cy="10.5" r="0.6" fill="currentColor" />
						<path d="M5 3.5h7M5 7h7M5 10.5h7" />
					</svg>
					목록보기
				</Link>
			</div>
		</nav>
	);
}

export default function ProjectDetail() {
	const { slug } = useParams();
	// jQuery는 사이드 영역(aside) 안에서만 동작합니다.
	const sideRef = useRef(null);

	// 사이드가 그려진 뒤 태그 접기를 연결하고, 다른 프로젝트로 가거나 페이지를 떠날 때 이벤트를 해제합니다.
	useEffect(() => {
		if (!sideRef.current) return; // 없는 프로젝트(404)면 연결하지 않습니다
		return initTagFold(sideRef.current);
	}, [slug]);

	const p = getProjectBySlug(slug);
	if (!p) return <NotFound />;
	const { prev, next } = getAdjacent(slug);
	const seo = detailSeo(p);

	return (
		<Layout page="page-detail" title={seo.title} description={seo.description}>
			<DetailHero p={p} />

			<section className="body">
				<div className="wrap layout">
					{/* key: 이전/다음으로 이동하면 사이드를 새로 그려서, 펼쳐 둔 태그가 다음 프로젝트에 남지 않게 합니다.
					    기본 정보(dl.facts)와 Skills·Tools(dl.tile)를 나눠 두어 1200px 이하에서 표 + 타일 배치로 바꿉니다. */}
					<aside className="side" aria-label="프로젝트 정보" key={p.slug} ref={sideRef}>
						<dl className="facts">
							{facts(p).map((item) => (
								<SideItem key={item.label} item={item} />
							))}
						</dl>
						{tagGroups(p).map((item) => (
							<dl className="tile" key={item.label}>
								<TagFold item={item} />
							</dl>
						))}
						<a
							className="btn"
							href={p.link.href}
							target="_blank"
							rel="noopener noreferrer"
							title="새 창 열림"
							aria-label={`${p.link.label} (새 탭에서 열림)`}
						>
							{p.link.label}
						</a>
					</aside>

					<div>
						<h2 className="h-main">담당 범위</h2>
						{/* 열 수는 클래스(scope-cols-1, -3)로 정해서 화면 폭별 CSS 규칙이 덮어쓸 수 있게 합니다. */}
						<div className={`scope scope-cols-${p.scopeCols}`}>
							{p.scopes.map((g, i) => (
								<ScopeGroup key={i} group={g} />
							))}
						</div>

						<h2 className="h-cases">핵심 구현</h2>
						{p.cases.map((c) => (
							<CaseItem key={c.no} c={c} />
						))}

						{p.note && (
							<div className="note">
								<h2>{p.note.title}</h2>
								<p>{p.note.text}</p>
							</div>
						)}

						<h2 className="h-retro">돌아보며</h2>
						<p className="retro">{p.retro}</p>

						<PrevNext prev={prev} next={next} />
					</div>
				</div>
			</section>
		</Layout>
	);
}
