import { Link } from 'react-router-dom';
import { asset } from '../utils/asset';
import { ProjectChips } from './Chip';
import TechTags from './TechTags';

// 프로젝트 카드. 썸네일·칩·회사·기간·이름·소개문은 두 모양이 같은 데이터를 씁니다.
// variant="home": 홈 대표 카드(브라우저 틀 썸네일 + 기술 + 자세히 보기, 3열 그리드)
// variant="list": 목록 한 줄(줄 전체가 링크). 900px 이하에서는 CSS로 2열·1열 카드가 됩니다.
export default function ProjectCard({ project: p, variant = 'list' }) {
	const to = `/projects/${p.slug}`;
	// 하나의 문자열로 넣어야 글자 사이 간격이 원래와 같습니다(글자 조각이 나뉘면 커닝이 달라짐).
	const meta = `${p.companyName} · ${p.period}`;

	if (variant === 'home') {
		return (
			<article className="pcard rv">
				{/* 이미지 링크: 링크 이름은 이미지 alt(어디로 가는지)로 정합니다. */}
				<Link className="fimg" to={to}>
					<div className="frame">
						<div className="bar">
							<i></i>
							<i></i>
							<i></i>
						</div>
						<img
							alt={`${p.name} 상세 보기`}
							className="thumb"
							decoding="async"
							loading="lazy"
							src={asset(p.thumb)}
						/>
					</div>
				</Link>
				<div className="pbody">
					<ProjectChips project={p} />
					<p className="pmeta muted">{meta}</p>
					<h3 className="ptitle">{p.name}</h3>
					<p className="pdesc">{p.intro}</p>
					<TechTags className="ftech" tags={p.featured.tech} />
					<Link className="flink" to={to} aria-label={`${p.name} 자세히 보기`}>
						자세히 보기 <span aria-hidden="true">→</span>
					</Link>
				</div>
			</article>
		);
	}

	return (
		<Link className="row" to={to} data-company={p.company}>
			{/* 같은 링크 안에 프로젝트 이름(h2)이 있어 썸네일은 장식으로 둡니다(이름 중복 읽기 방지). */}
			<img className="thumb" src={asset(p.thumb)} alt="" loading="lazy" decoding="async" />
			<ProjectChips project={p} />
			<div className="info">
				<p className="meta">{meta}</p>
				<h2>{p.name}</h2>
				<p className="desc">{p.intro}</p>
			</div>
			<span className="go" aria-hidden="true">
				→
			</span>
		</Link>
	);
}
