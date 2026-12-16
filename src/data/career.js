// 경력 데이터. 홈 경력 타임라인·프로필 경력·프로젝트 목록 필터 탭이 이 파일을 읽습니다(최신 회사 먼저).
// projects: slug가 있으면 이름·기간을 data/projects.js에서 가져오고, 상세가 없는 항목만 name·period를 직접 씁니다.
// brief: 홈 타임라인의 한 줄 소개, summary: 프로필의 소개
export const careers = [
	{
		id: 'fv',
		company: '퍼스트밸류',
		period: '2025.03 ~ 2026.06',
		role: 'ICT 연구원 · 매니저',
		brief: '퍼스트밸류 기업소개·핀버·굿메이드의 프론트엔드를 단독 제작',
		summary:
			'핀테크 플랫폼 핀버, 굿즈 플랫폼 굿메이드, 기업 소개 사이트의 반응형 퍼블리싱과 UI 개발을 단독으로 맡았습니다.',
		projects: [
			{
				slug: 'finber',
				items: [
					'전체 페이지와 팝업 제작, 헤더·푸터·모달·토스트 공통 스크립트 구성',
					'약관 11종 시행일별 이력 셀렉트, 휴대폰·이메일 인증 UI',
					'마이리포트(판매 분석·시장 트렌드·마진율 계산기)와 어드민 홈 대시보드',
				],
			},
			{
				slug: 'goodmade',
				items: [
					'전체 페이지 퍼블리싱과 UI 개발',
					'이미지·영상이 함께 도는 메인 비주얼 슬라이더',
					'포트폴리오 이미지 슬라이드 팝업 등 공통 영역 구성',
				],
			},
			{
				slug: 'fvcorp',
				items: ['국문·영문 기업 소개 사이트 제작'],
			},
		],
		tags: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', 'GSAP', 'Swiper', 'Chart.js', 'Vimeo Player API'],
	},
	{
		id: 'bm',
		company: '블루엠텍',
		period: '2018.09 ~ 2025.03',
		role: 'ICT 부서 UX/UI팀 · 과장',
		brief: '블루팜코리아 등 쇼핑몰 4곳의 리뉴얼·운영, 블루닥과 자사·외주 사이트 퍼블리싱',
		summary:
			'전문의약품 B2B 쇼핑몰 블루팜코리아를 비롯한 자사·외주 웹 서비스의 퍼블리싱과 UI 개발, 기술 이슈 대응을 맡았습니다.',
		projects: [
			{
				slug: 'bluepharm',
				items: [
					'4개 쇼핑몰의 로그인·메인·상품 상세·결제·마이페이지·기획전 등 페이지별 리뉴얼과 기능 추가',
					'은행 로고 대표 색상으로 만든 결제 카드 슬라이드 (PC·모바일)',
					'쇼츠 화면과 스크립트, Chart.js 실시간 대시보드',
				],
			},
			{
				slug: 'bluedoc',
				items: ['마이페이지 반응형과 스크립트 로직', '채용공고 상세, 쇼츠 반응형, 증명사진 업로드·크롭'],
			},
			{
				slug: 'bmcorp',
				items: ['반응형 사이트 리뉴얼, GSAP ScrollTrigger 스크롤 모션'],
			},
			{
				slug: 'logis',
				items: ['PC·모바일 적응형 랜딩 페이지 퍼블리싱'],
			},
			{
				name: '외주 사이트',
				period: '2018 ~ 2022',
				items: ['반응형·적응형 사이트, 랜딩·이벤트 페이지 퍼블리싱 전담'],
			},
		],
		tags: [
			'HTML5',
			'CSS3',
			'JavaScript',
			'jQuery',
			'jQuery UI',
			'GSAP ScrollTrigger',
			'Swiper',
			'Chart.js',
			'Cropper.js',
		],
	},
];
