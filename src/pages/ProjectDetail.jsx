import { Link, useParams } from 'react-router-dom'
import Layout from '../components/Layout'
import NotFound from './NotFound'
import { asset } from '../utils/asset'
import { projects } from '../data/projects'
import '../styles/detail.css'

// 사이드 정보의 Skills / Tools 태그. 많으면 '더보기'로 펼칩니다(CSS 체크박스 방식).
function TagFold({ item }) {
  const id = `fold-${item.label.toLowerCase()}`
  return (
    <div className="fold">
      <input type="checkbox" id={id} className="fold-cb" aria-label={`${item.label} 모두 보기`} />
      <dt>
        {item.label}{' '}
        <label htmlFor={id} className="fold-btn">
          <span className="more">더보기</span>
          <span className="less">접기</span>
          <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 3.5 5 6.5 8 3.5" />
          </svg>
        </label>
      </dt>
      <dd className={item.tools ? 'tags tools' : 'tags'}>
        {item.tags.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </dd>
    </div>
  )
}

function SideItem({ item }) {
  if (item.tags) return <TagFold item={item} />
  // '퍼블 3'처럼 강조할 부분만 색을 바꿉니다.
  const parts = item.highlight ? item.value.split(item.highlight) : [item.value]
  return (
    <div>
      <dt>{item.label}</dt>
      <dd>
        {parts[0]}
        {item.highlight && <span className="hl">{item.highlight}</span>}
        {parts[1]}
      </dd>
    </div>
  )
}

function PrevNext({ prev, next }) {
  return (
    <nav aria-label="프로젝트 이동" className="pn">
      <div className="pn-grid">
        {prev ? (
          <Link to={`/projects/${prev.slug}`} className="pn-card prev">
            <span className="lb">← 이전 프로젝트</span>
            <span className="tt">{prev.name}</span>
          </Link>
        ) : (
          <div className="pn-card prev is-off" aria-disabled="true">
            <span className="lb">← 이전 프로젝트</span>
            <span className="tt">등록된 이전 프로젝트가 없습니다</span>
          </div>
        )}
        {next ? (
          <Link to={`/projects/${next.slug}`} className="pn-card next">
            <span className="lb">다음 프로젝트 →</span>
            <span className="tt">{next.name}</span>
          </Link>
        ) : (
          <div className="pn-card next is-off" aria-disabled="true">
            <span className="lb">다음 프로젝트 →</span>
            <span className="tt">등록된 다음 프로젝트가 없습니다</span>
          </div>
        )}
      </div>
      <div className="pn-list">
        <Link to="/projects" className="sub-link">
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <circle cx="2.2" cy="3.5" r="0.6" fill="currentColor" />
            <circle cx="2.2" cy="7" r="0.6" fill="currentColor" />
            <circle cx="2.2" cy="10.5" r="0.6" fill="currentColor" />
            <path d="M5 3.5h7M5 7h7M5 10.5h7" />
          </svg>
          목록보기
        </Link>
      </div>
    </nav>
  )
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const index = projects.findIndex((p) => p.slug === slug)
  if (index < 0) return <NotFound />
  const p = projects[index]

  return (
    <Layout page="page-detail" title={`${p.title} · 김성우`}>
      <section className="hero">
        <div className="wrap">
          <div className="hero-top">
            <p className="kicker">{p.kicker}</p>
            <nav aria-label="현재 위치" className="crumb">
              <Link to="/projects">프로젝트</Link>
              <span aria-hidden="true">/</span>
              <span>{p.crumb}</span>
            </nav>
          </div>
          <h1>{p.title}</h1>
          <p className="intro">{p.intro}</p>
          <img className="hero-img" src={asset(p.heroImage)} alt={p.heroAlt} />
          {p.siteNotes.length > 0 && (
            <div className="site-note">
              <b>
                <span className="ico" aria-hidden="true">i</span>사이트 안내
              </b>
              <ul>
                {p.siteNotes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <section className="body">
        <div className="wrap layout">
          <aside className="side" aria-label="프로젝트 정보">
            <dl>
              {p.side.map((item) => (
                <SideItem key={item.label} item={item} />
              ))}
            </dl>
            <a className="btn" href={p.link.href} target="_blank" rel="noreferrer">
              {p.link.label}
            </a>
          </aside>

          <div>
            <h2 className="h-main">담당 범위</h2>
            <div className="scope" style={{ gridTemplateColumns: `repeat(${p.scopeCols},minmax(0,1fr))` }}>
              {p.scopes.map((g, i) => (
                <div className="scope-g" key={i}>
                  {g.title && <h3 className="mono scope-title">{g.title}</h3>}
                  <ul>
                    {g.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <h2 className="h-cases">핵심 구현</h2>
            {p.cases.map((c) => (
              <article className="case" key={c.no}>
                <span className="no" aria-hidden="true">{c.no}</span>
                <div>
                  <p className="case-meta">
                    <span className="badge">{c.scope}</span>
                    <span className="mono case-tech">{c.tech}</span>
                  </p>
                  <h3>{c.title}</h3>
                  <dl>
                    <dt>상황</dt>
                    <dd>{c.why}</dd>
                    <dt>구현</dt>
                    <dd className="how">{c.how}</dd>
                  </dl>
                </div>
              </article>
            ))}

            {p.note && (
              <div className="note">
                <h2>{p.note.title}</h2>
                <p>{p.note.text}</p>
              </div>
            )}

            <h2 className="h-retro">돌아보며</h2>
            <p className="retro">{p.retro}</p>

            <PrevNext prev={projects[index - 1]} next={projects[index + 1]} />
          </div>
        </div>
      </section>
    </Layout>
  )
}
