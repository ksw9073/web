import { Link } from 'react-router-dom'
import Layout from '../components/Layout'

export default function NotFound() {
  return (
    <Layout page="page-notfound" title="페이지를 찾을 수 없습니다 · 김성우">
      <section style={{ padding: '120px 0', textAlign: 'center' }}>
        <div className="wrap">
          <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: '#1353D8' }}>404</p>
          <h1 style={{ margin: '12px 0 0', fontSize: 36 }}>페이지를 찾을 수 없습니다</h1>
          <p style={{ margin: '16px 0 32px', color: '#5B626C' }}>주소가 바뀌었거나 없는 페이지입니다.</p>
          <Link to="/" style={{ color: '#1353D8', fontWeight: 600 }}>홈으로 돌아가기 →</Link>
        </div>
      </section>
    </Layout>
  )
}
