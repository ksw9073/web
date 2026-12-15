// 안내(i) 아이콘(장식용이라 화면 읽기에서는 숨깁니다).
export default function InfoIcon() {
	return (
		<svg
			aria-hidden="true"
			fill="none"
			height="20"
			stroke="currentColor"
			strokeLinecap="round"
			strokeLinejoin="round"
			strokeWidth="2"
			viewBox="0 0 24 24"
			width="20"
		>
			<circle cx="12" cy="12" r="9"></circle>
			<path d="M12 11v5M12 8h.01"></path>
		</svg>
	);
}
