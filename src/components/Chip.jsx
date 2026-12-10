// 프로젝트 표시 칩. 기여도는 파란색(.chip), 형태는 갈색(.chip.br). 스타일은 global.css "프로젝트 표시".
export default function Chip({ tone, children }) {
	return <span className={tone === 'form' ? 'chip br' : 'chip'}>{children}</span>;
}

// 프로젝트 카드·목록 공통 칩 두 개(기여도, 형태)
export function ProjectChips({ project }) {
	return (
		<div className="chips">
			<Chip tone="share">{`기여도 ${project.share}%`}</Chip>
			<Chip tone="form">{project.form}</Chip>
		</div>
	);
}
