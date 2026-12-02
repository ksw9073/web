import { useState } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import { asset } from '../utils/asset'
import { companies, projects } from '../data/projects'
import '../styles/projects.css'

export default function Projects() {
  const [filter, setFilter] = useState('all')

  const list = filter === 'all' ? projects : projects.filter((p) => p.company === filter)
  const count = (id) => (id === 'all' ? projects.length : projects.filter((p) => p.company === id).length)

  return (
    <Layout page="page-projects" title="프로젝트 · 김성우">
      <section style={{ padding: '80px 0 120px' }}>
        <div className="wrap">
          <p className="eyebrow">PROJECTS</p>
          <h1 className="title">프로젝트</h1>
          <p className="lead">
            블루엠텍과 퍼스트밸류에서 작업한 사이트 {projects.length}개입니다. 줄을 누르면 상세 내용을 볼 수 있습니다.
          </p>

          <div role="tablist" aria-label="회사별 필터" className="tabs">
            {companies.map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={filter === c.id}
                className={filter === c.id ? 'tab on' : 'tab'}
                onClick={() => setFilter(c.id)}
              >
                {`${c.name} ${count(c.id)}`}
              </button>
            ))}
          </div>

          <div className="head">
            <span>번호</span>
            <span>미리보기</span>
            <span>프로젝트</span>
            <span className="c4">기간</span>
            <span className="c5">기여도</span>
            <span></span>
          </div>
          {list.map((p, i) => (
            <Link key={p.slug} className="row" to={`/projects/${p.slug}`}>
              <span className="mono c1 no">{String(i + 1).padStart(2, '0')}</span>
              <img src={asset(p.thumb)} alt={`${p.name} 화면`} />
              <div className="info">
                <p className="mono meta">
                  {p.companyName} · {p.form}
                </p>
                <h2 title={p.name}>{p.name}</h2>
                <p className="desc">{p.summary}</p>
              </div>
              <span className="mono c4 period">{p.period}</span>
              <span className="c5">
                <span className="chip">{p.share}</span>
              </span>
              <span className="go" aria-hidden="true">
                →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </Layout>
  )
}
