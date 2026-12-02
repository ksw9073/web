// 상세 페이지 사이드의 Skills / Tools 태그 "더보기 / 접기".
// 사용 요소: 묶음 .fold, 버튼 .fold-btn(aria-expanded), 버튼 글자 .fold-txt, 태그 목록 .tags
// 접힘/펼침은 .fold의 is-open 클래스로 정하고, 한 줄 높이·화살표 회전은 CSS(detail.css)가 맡습니다.
import $ from 'jquery'

// root: 사이드 영역(aside). 돌려주는 함수를 부르면 이벤트가 해제됩니다.
export function initFold(root) {
  const $root = $(root)

  // button이라 마우스 클릭과 키보드(Enter, Space)가 모두 click으로 들어옵니다.
  $root.on('click.fold', '.fold-btn', function () {
    const $fold = $(this).closest('.fold')
    const open = !$fold.hasClass('is-open') // 지금과 반대 상태로 바꿉니다

    $fold.toggleClass('is-open', open)
    $(this).attr('aria-expanded', String(open))
    $(this).find('.fold-txt').text(open ? '접기' : '더보기')
  })

  // 정리: 이 기능이 붙인 이벤트(.fold)만 해제합니다.
  return () => $root.off('.fold')
}
