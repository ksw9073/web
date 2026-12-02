import { useEffect } from 'react'
import Header from './Header'
import Footer from './Footer'

// 모든 페이지의 공통 틀. page는 페이지별 스타일 범위(클래스), title은 탭 제목입니다.
export default function Layout({ page, title, children }) {
  useEffect(() => {
    document.title = title
  }, [title])

  return (
    <div className={`page ${page}`}>
      <Header />
      {children}
      <Footer />
    </div>
  )
}
