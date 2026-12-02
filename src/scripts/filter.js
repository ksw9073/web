// 프로젝트 목록의 회사 탭 필터(전체 / 블루엠텍 / 퍼스트밸류).
// 사용 요소: 탭 버튼 [role="tab"](data-filter), 프로젝트 줄 .row(data-company), 줄 번호 .no
// 줄은 React가 모두 그려 두고, 여기서는 보이기/숨기기, 번호, 탭 선택 표시만 바꿉니다.
import $ from 'jquery'

// root: 탭과 목록을 감싼 요소. 돌려주는 함수를 부르면 이벤트가 해제됩니다.
export function initFilter(root) {
  const $root = $(root)

  // 탭을 누르면 해당 회사의 줄만 보여 줍니다.
  $root.on('click.filter', '[role="tab"]', function () {
    const filter = $(this).data('filter')

    // 1) 탭 선택 표시: 누른 탭만 on 클래스와 aria-selected="true"
    $root.find('[role="tab"]').each(function () {
      const selected = $(this).data('filter') === filter
      $(this).toggleClass('on', selected).attr('aria-selected', String(selected))
    })

    // 2) 줄 보이기/숨기기 + 보이는 줄만 01부터 번호 다시 매기기
    let no = 0
    $root.find('.row').each(function () {
      const show = filter === 'all' || $(this).data('company') === filter
      $(this).toggle(show)
      if (show) {
        no += 1
        $(this).find('.no').text(String(no).padStart(2, '0'))
      }
    })
  })

  // 정리: 이 기능이 붙인 이벤트(.filter)만 해제합니다.
  return () => $root.off('.filter')
}
