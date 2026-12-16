import CheckIcon from './CheckIcon';
import { asset } from '../utils/asset';
import { site } from '../data/site';

// 페이지 맨 아래 검은 연락처 영역(홈·프로필 공통). 스타일은 global.css "연락처"(홈 시안 기준) 한 곳에서만 관리합니다.
export default function ContactSection() {
	return (
		<section className="contact">
			<div className="wrap">
				<h2 className="contact-h">
					<CheckIcon size="26" strokeWidth="2" />
					함께 일할 기회를 찾고 있습니다
				</h2>
				<a className="bigmail" href={`mailto:${site.email}`}>
					{site.email}
				</a>
				<p className="contact-text">
					채용 제안이나 작업에 대한 질문은 <br className="br-m" />
					메일로 편하게 보내 주세요.
				</p>
				{/* 버튼 줄(PDF 포트폴리오·GitHub는 새 탭으로 엽니다) */}
				<div className="btn-row contact-btns">
					<a
						className="contact-btn"
						aria-label="PDF 포트폴리오 (새 탭에서 열림)"
						href={asset(site.portfolio)}
						target="_blank"
						rel="noopener noreferrer"
					>
						PDF 포트폴리오
					</a>
					<a
						className="contact-btn line"
						aria-label="GitHub (새 탭에서 열림)"
						href={site.github}
						target="_blank"
						rel="noopener noreferrer"
					>
						GitHub
					</a>
				</div>
			</div>
		</section>
	);
}
