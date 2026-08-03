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
        <Link to="/" className="header__brand" aria-label="AI Gameopedia home">
          <img
            className="header__logo"
            src="/logo.png"
            alt="AI Gameopedia"
            width={220}
            height={56}
          />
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
