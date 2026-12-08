import CheckIcon from './CheckIcon';

// 페이지 맨 아래 검은 연락처 영역(홈·프로필 공통). 스타일은 global.css "연락처", children은 아래 버튼 줄입니다.
export default function ContactSection({ children }) {
	return (
		<section className="contact">
			<div className="wrap">
				<h2 className="contact-h">
					<CheckIcon size="26" strokeWidth="2" />
					함께 일할 기회를 찾고 있습니다
				</h2>
				<a className="bigmail" href="mailto:k_sw0703@naver.com">
					k_sw0703@naver.com
				</a>
				<p className="contact-text">
					채용 제안이나 작업에 대한 질문은 <br className="br-m" />
					메일로 편하게 보내 주세요.
				</p>
				{children}
			</div>
		</section>
	);
}
