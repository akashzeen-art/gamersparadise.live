import { useEffect, useId, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import './Header.css'

type HeaderProps = {
  onSearch: (value: string) => void
  search: string
  homeAnchors?: boolean
}

export default function Header({ onSearch, search, homeAnchors = false }: HeaderProps) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const navigate = useNavigate()

  useEffect(() => {
    if (!open) return

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }

    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const close = () => setOpen(false)

  const aiPicksTo = homeAnchors ? '/#ai-picks' : '#ai-picks'
  const libraryTo = homeAnchors ? '/#library' : '#library'

  const handleSearch = (value: string) => {
    onSearch(value)
    if (homeAnchors && value.trim()) {
      navigate(`/?q=${encodeURIComponent(value.trim())}`)
    }
  }

  return (
    <header className={`nav ${open ? 'is-open' : ''}`} id="nav">
      <div className="nav__inner">
        <Link to="/" className="logo" aria-label="GamesParadise home" onClick={close}>
          <span className="logo-dot" aria-hidden="true" />
          <span className="logo__text">
            funz<em>24</em>games
          </span>
        </Link>

        <ul className="nav-links nav-links--desktop">
          <li>
            <NavLink to="/" end onClick={close}>
              Home
            </NavLink>
          </li>
          <li>
            <Link to={aiPicksTo} onClick={close}>
              AI Picks
            </Link>
          </li>
          <li>
            <Link to={libraryTo} onClick={close}>
              Library
            </Link>
          </li>
          <li>
            <NavLink to="/profile" onClick={close}>
              Profile
            </NavLink>
          </li>
        </ul>

        <div className="nav__right">
          <label className="nav-search nav-search--desktop">
            <span className="sr-only">Search games</span>
            <input
              type="search"
              placeholder="Search games…"
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
            />
          </label>

          <Link to={aiPicksTo} className="nav-cta" onClick={close}>
            Ask AI
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </Link>

          <button
            type="button"
            className={`nav-burger ${open ? 'is-active' : ''}`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div
        className={`nav__backdrop ${open ? 'is-visible' : ''}`}
        onClick={close}
        aria-hidden="true"
      />

      <div
        id={panelId}
        className={`nav__panel ${open ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!open}
      >
        <label className="nav-search nav-search--mobile">
          <span className="sr-only">Search games</span>
          <input
            type="search"
            placeholder="Search games…"
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
          />
        </label>

        <nav className="nav-links nav-links--mobile" aria-label="Mobile">
          <NavLink to="/" end onClick={close}>
            Home
          </NavLink>
          <Link to={aiPicksTo} onClick={close}>
            AI Picks
          </Link>
          <Link to={libraryTo} onClick={close}>
            Library
          </Link>
          <NavLink to="/profile" onClick={close}>
            Profile
          </NavLink>
        </nav>

        <p className="nav__panel-note">GamesParadise · Instant play</p>
      </div>
    </header>
  )
}
