// 프로젝트 목록의 회사 탭 필터(전체 / 블루엠텍 / 퍼스트밸류).
// 줄은 React가 모두 그려 두고, 여기서는 보이기/숨기기, 줄 번호, 탭 선택 표시만 바꿉니다.
import $ from 'jquery';

// 탭 필터를 연결하고, 이벤트를 해제하는 함수를 돌려줍니다. root: 탭과 목록을 감싼 요소
export function initProjectFilter(root) {
	const $tabs = $(root).find('[role="tab"]');
	const $rows = $(root).find('.row');

	// 누른 탭만 선택 표시(on 클래스, aria-selected="true")
	function selectTab(filter) {
		$tabs.each(function () {
			const selected = $(this).data('filter') === filter;
			$(this).toggleClass('on', selected).attr('aria-selected', String(selected));
		});
	}

	// 해당 회사의 줄만 보이고, 보이는 줄에 01부터 번호를 다시 매김
	function showRows(filter) {
		let no = 0;
		$rows.each(function () {
			const show = filter === 'all' || $(this).data('company') === filter;
			$(this).toggle(show);
			if (show) {
				no += 1;
				$(this).find('.no').text(String(no).padStart(2, '0'));
			}
		});
	}

	// 탭을 누르면 해당 회사의 줄만 보여 줍니다.
	$tabs.on('click', function () {
		const filter = $(this).data('filter');
		selectTab(filter);
		showRows(filter);
	});

	// 정리: 탭에 붙인 클릭 이벤트를 해제합니다(페이지를 떠날 때 React가 호출).
	return function () {
		$tabs.off('click');
	};
}
