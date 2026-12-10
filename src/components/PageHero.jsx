import { Fragment } from 'react';
import { Link } from 'react-router-dom';

// 홈을 뺀 페이지(프로젝트 목록·프로필·상세) 상단 공통: 라벨, 현재 위치(선택), 제목(h1), 설명(선택).
// 글자 크기·위 여백은 global.css "페이지 히어로"의 변수로 구간마다 바뀝니다. 아래 여백은 각 페이지가 정합니다.
// breadcrumb: [{ to, label }, ..., { label }] — 마지막 항목이 현재 페이지
// aside: 제목·설명 옆에 둘 내용(프로필 정보 카드). 있으면 제목·설명과 함께 .ph-main 그리드로 묶습니다.
export default function PageHero({ eyebrow, breadcrumb, title, description, aside }) {
	const text = (
		<>
			<h1 className="ph-title">{title}</h1>
			{description && <p className="ph-desc">{description}</p>}
		</>
	);
	return (
		<div className="page-hero">
			<div className="ph-top">
				<p className="ph-label">{eyebrow}</p>
				{breadcrumb && (
					<nav aria-label="현재 위치" className="ph-crumb">
						{breadcrumb.map((item, i) =>
							item.to ? (
								<Fragment key={item.label}>
									<Link to={item.to}>{item.label}</Link>
									<span aria-hidden="true">/</span>
								</Fragment>
							) : (
								<span key={item.label} aria-current={i === breadcrumb.length - 1 ? 'page' : undefined}>
									{item.label}
								</span>
							)
						)}
					</nav>
				)}
			</div>
			{aside ? (
				<div className="ph-main">
					<div>{text}</div>
					{aside}
				</div>
			) : (
				text
			)}
		</div>
	);
}
