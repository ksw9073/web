import CheckIcon from './CheckIcon';

// 페이지 맨 아래 검은 연락처 영역(홈·프로필 공통). mailStyle은 이메일 글자에 더할 스타일, children은 아래 버튼 줄입니다.
export default function ContactSection({ mailStyle, children }) {
	return (
		<section style={{ padding: '160px 0 140px', background: '#111418', color: '#FFFFFF', textAlign: 'center' }}>
			<div className="wrap">
				<h2
					style={{
						margin: '0',
						display: 'inline-flex',
						alignItems: 'center',
						gap: '12px',
						fontSize: '24px',
						fontWeight: '400',
					}}
				>
					<CheckIcon size="26" strokeWidth="2" />
					함께 일할 기회를 찾고 있습니다
				</h2>
				<a
					className="bigmail"
					href="mailto:k_sw0703@naver.com"
					style={{
						display: 'block',
						marginTop: '56px',
						lineHeight: '1.1',
						fontWeight: '200',
						letterSpacing: '-0.02em',
						color: '#FFFFFF',
						...mailStyle,
					}}
				>
					k_sw0703@naver.com
				</a>
				<p style={{ margin: '48px 0 0', fontSize: '16px', color: '#B8BDC5' }}>
					채용 제안이나 작업에 대한 질문은 메일로 편하게 보내 주세요.
				</p>
				{children}
			</div>
		</section>
	);
}
