// 기술 태그 목록(span 나열). 모양은 쓰는 곳의 클래스(.tags, .tags.tools, .ftech 등)가 정합니다.
// as: 감싸는 요소(기본 div, 상세 사이드는 dd), 나머지 속성(id 등)은 감싸는 요소에 붙습니다.
export default function TechTags({ tags, as: Tag = 'div', ...rest }) {
	return (
		<Tag {...rest}>
			{tags.map((t) => (
				<span key={t}>{t}</span>
			))}
		</Tag>
	);
}
