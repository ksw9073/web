import Header from './Header'
import Footer from './Footer'
import Seo from './Seo'

// 모든 페이지의 공통 틀. page는 페이지별 스타일 범위(클래스), title·description은 탭 제목과 검색·공유용 설명입니다.
export default function Layout({ page, title, description, children }) {
  return (
    <div className={`page ${page}`}>
      <Seo title={title} description={description} />
      <Header />
      {children}
      <Footer />
    </div>
  )
}
