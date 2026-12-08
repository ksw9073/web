// 헤더 고정 동작.
// - 아래로 스크롤해서 원래 헤더가 화면 밖으로 나가면, 고정 헤더가 위에서 아래로 내려오며 나타납니다.
// - 위로 스크롤하면 고정 헤더가 아래에서 위로 올라가며 사라집니다.
// 상태는 .hd-in의 클래스로만 정하고, 움직임(애니메이션)은 CSS(global.css)가 맡습니다.
// - 고정 헤더가 보이는 동안에는 html에 hd-shown을 붙여, 다른 고정 요소(상세페이지 왼쪽 카드 등)가 헤더 높이만큼 비켜 서게 합니다.
import $ from 'jquery';

const $html = $(document.documentElement);

const LIMIT = 80; // 원래 헤더 높이(px)를 잴 수 없을 때 쓰는 기본값. 이 높이를 넘어 내려가야 고정 헤더가 나옵니다.
const GAP = 4; // 이 값보다 적게 움직인 스크롤은 떨림으로 보고 무시합니다.
const HIDE_MS = 400; // 사라지는 애니메이션이 끝났다는 신호가 없을 때를 위한 대비 시간

// 고정 헤더를 연결하고, 이벤트를 해제하는 함수를 돌려줍니다. root: .hd-in 요소
export function initStickyHeader(root) {
	const $hd = $(root);
	const $win = $(window);
	let lastY = window.scrollY;
	let waiting = false; // 한 프레임에 한 번만 계산하기 위한 표시
	let hideTimer = 0;

	// 고정 상태를 모두 끄고 원래 자리(맨 위)로 돌아갑니다.
	function reset() {
		window.clearTimeout(hideTimer);
		$hd.removeClass('is-fixed is-show is-hide');
		$html.removeClass('hd-shown');
	}

	function show() {
		window.clearTimeout(hideTimer);
		$hd.addClass('is-fixed is-show').removeClass('is-hide');
		$html.addClass('hd-shown');
	}

	function hide() {
		$hd.addClass('is-hide').removeClass('is-show');
		// 헤더가 올라가기 시작할 때 바로 떼야 왼쪽 카드도 같이 올라갑니다.
		$html.removeClass('hd-shown');
		// 애니메이션이 끝나면 고정을 풉니다(움직임 줄이기 설정에서도 대비 시간 뒤에 풀립니다).
		window.clearTimeout(hideTimer);
		hideTimer = window.setTimeout(reset, HIDE_MS);
	}

	function update() {
		waiting = false;
		// 모바일 메뉴가 열린 동안(body 고정으로 스크롤 위치가 0이 됨)은 상태를 바꾸지 않습니다.
		if ($html.hasClass('menu-open')) return;
		const y = window.scrollY;
		const diff = y - lastY;
		// 원래 헤더 높이. rem이라 좁은 화면(html 글자 크기 9px 이하)에서는 80px보다 작아지므로 그때그때 잽니다.
		const limit = root.offsetHeight || LIMIT;

		if (y <= limit) {
			// 원래 헤더가 아직 보이는 위치: 고정을 풀고 원래 헤더를 그대로 보여줍니다.
			reset();
			lastY = y;
			return;
		}
		if (Math.abs(diff) < GAP) return;

		if (diff > 0) {
			// 아래로: 고정 헤더가 아직 없거나 사라지는 중이면 다시 내려오게 합니다.
			if (!$hd.hasClass('is-show')) show();
		} else if ($hd.hasClass('is-show')) {
			// 위로: 보이던 고정 헤더를 올려서 숨깁니다.
			hide();
		}
		lastY = y;
	}

	function onScroll() {
		if (waiting) return;
		waiting = true;
		window.requestAnimationFrame(update);
	}

	$win.on('scroll.stickyHeader', onScroll);
	update();

	// 정리: 스크롤 이벤트와 대기 중인 타이머를 해제하고 hd-shown을 뗍니다(컴포넌트가 사라질 때 React가 호출).
	return function () {
		$win.off('scroll.stickyHeader');
		window.clearTimeout(hideTimer);
		$html.removeClass('hd-shown');
	};
}
