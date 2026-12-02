import { Link, NavLink } from 'react-router-dom'
import { asset } from '../utils/asset'

const menus = [
  { to: '/', label: '홈', end: true },
  { to: '/projects', label: '프로젝트' },
  { to: '/profile', label: '프로필' },
]

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap bar">
        <Link to="/" className="brand" aria-label="Kim Sungwoo 홈으로">
          <img src={asset('images/logo.png')} alt="" />
          <span className="brand-text">
            <span className="brand-name">Kim Sungwoo</span>
            <span className="brand-role">Web Publisher</span>
          </span>
        </Link>
        <nav className="gnb" aria-label="주 메뉴">
          {menus.map((m) => (
            <NavLink key={m.to} to={m.to} end={m.end}>
              {m.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
