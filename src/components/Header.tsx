import { Link, NavLink } from 'react-router-dom'
import './Header.css'

type HeaderProps = {
  onSearch: (value: string) => void
  search: string
}

export default function Header({ onSearch, search }: HeaderProps) {
  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" className="header__brand">
          <span className="header__orb" />
          <span className="header__name">
            Gameopedia<span>AI</span>
          </span>
        </Link>

        <nav className="header__nav" aria-label="Primary">
          <NavLink to="/" end>
            Home
          </NavLink>
          <a href="#ai-picks">AI Picks</a>
          <a href="#library">Library</a>
        </nav>

        <label className="header__search">
          <span className="sr-only">Search games</span>
          <input
            type="search"
            placeholder="Search 170 games..."
            value={search}
            onChange={(e) => onSearch(e.target.value)}
          />
        </label>
      </div>
    </header>
  )
}
