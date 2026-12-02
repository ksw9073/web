// 상세 페이지 사이드의 Skills / Tools 태그 "더보기 / 접기".
// 접힘/펼침은 .fold의 is-open 클래스로 정하고, 한 줄 높이·화살표 회전은 CSS(detail.css)가 맡습니다.
import $ from 'jquery';

// 태그 접기를 연결하고, 이벤트를 해제하는 함수를 돌려줍니다. root: 사이드 영역(aside)
export function initTagFold(root) {
	const $buttons = $(root).find('.fold-btn');

	// 버튼 하나의 묶음을 열거나 닫고, 버튼 글자와 aria-expanded를 맞춤
	function setOpen($button, open) {
		$button.closest('.fold').toggleClass('is-open', open);
		$button.attr('aria-expanded', String(open));
		$button.find('.fold-txt').text(open ? '접기' : '더보기');
	}

	// button이라 마우스 클릭과 키보드(Enter, Space)가 모두 click으로 들어옵니다.
	$buttons.on('click', function () {
		const isOpen = $(this).closest('.fold').hasClass('is-open');
		setOpen($(this), !isOpen); // 지금과 반대 상태로 바꿉니다
	});

	// 정리: 버튼에 붙인 클릭 이벤트를 해제합니다(다른 프로젝트로 가거나 페이지를 떠날 때 React가 호출).
	return function () {
		$buttons.off('click');
	};
}
