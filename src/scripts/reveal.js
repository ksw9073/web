// 홈 화면의 스크롤 등장 모션. 요소가 화면에 들어오면 아래에서 위로 올라오며 나타납니다(한 번만).
// 숨김·등장 모양과 시간은 CSS(home.css "스크롤 등장 모션")가 맡고, 여기서는 is-in 클래스와 순서만 정합니다.
import $ from 'jquery';

// 스크롤 등장 모션을 연결하고, 해제하는 함수를 돌려줍니다. root: 홈 페이지 영역
export function initReveal(root) {
	const $items = $(root).find('.rv');
	const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	// 모션이 끝난 요소는 rv 클래스를 빼서 원래 스타일로 돌려놓음
	function finishReveal(el) {
		$(el).removeClass('rv is-in').css('--rv-order', '');
	}

	// 모션을 줄이는 설정이거나 IntersectionObserver가 없으면 바로 보여 줌
	if (reduceMotion || !('IntersectionObserver' in window)) {
		$items.each(function () {
			finishReveal(this);
		});
		return function () {};
	}

	// 한 번에 들어온 요소들을 묶음(.rv-group)별로 0, 1, 2… 순서를 매겨 차례로 올라오게 함
	function showItems(entries) {
		const visible = entries
			.filter((entry) => entry.isIntersecting)
			.map((entry) => entry.target)
			.sort((a, b) => $items.index(a) - $items.index(b)); // 화면 위 순서대로
		const countByGroup = new Map();

		visible.forEach((el) => {
			const group = $(el).closest('.rv-group').get(0) || el;
			const order = countByGroup.get(group) || 0;
			countByGroup.set(group, order + 1);

			observer.unobserve(el); // 한 번만 실행
			$(el).css('--rv-order', order).addClass('is-in');
		});
	}

	const observer = new IntersectionObserver(showItems, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
	$items.each(function () {
		observer.observe(this);
	});

	// 올라오는 모션(opacity)이 끝나면 정리. 안쪽 요소의 transition은 무시합니다.
	$items.on('transitionend', function (event) {
		if (event.target === this && event.originalEvent.propertyName === 'opacity') {
			finishReveal(this);
		}
	});

	// 정리: 관찰을 멈추고 이벤트를 해제합니다(페이지를 떠날 때 React가 호출).
	return function () {
		observer.disconnect();
		$items.off('transitionend');
	};
}
