import { useEffect, useId, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import './Header.css'

type HeaderProps = {
  onSearch: (value: string) => void
  search: string
}

export default function Header({ onSearch, search }: HeaderProps) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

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

  return (
    <header className={`header ${open ? 'is-open' : ''}`}>
      <div className="header__inner">
        <Link
          to="/"
          className="header__brand"
          aria-label="AI Gameopedia home"
          onClick={close}
        >
          <img
            className="header__logo"
            src="/logo.png"
            alt="AI Gameopedia"
            width={220}
            height={56}
          />
        </Link>

        <nav className="header__nav header__nav--desktop" aria-label="Primary">
          <NavLink to="/" end>
            Home
          </NavLink>
          <a href="#ai-picks">AI Picks</a>
          <a href="#library">Library</a>
        </nav>

        <label className="header__search header__search--desktop">
          <span className="sr-only">Search games</span>
          <input
            type="search"
            placeholder="Search 170 games..."
            value={search}
            onChange={(e) => onSearch(e.target.value)}
          />
        </label>

        <button
          type="button"
          className={`header__burger ${open ? 'is-active' : ''}`}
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

      <div
        className={`header__backdrop ${open ? 'is-visible' : ''}`}
        onClick={close}
        aria-hidden="true"
      />

      <div
        id={panelId}
        className={`header__panel ${open ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!open}
      >
        <label className="header__search header__search--mobile">
          <span className="sr-only">Search games</span>
          <input
            type="search"
            placeholder="Search 170 games..."
            value={search}
            onChange={(e) => onSearch(e.target.value)}
          />
        </label>

        <nav className="header__nav header__nav--mobile" aria-label="Mobile">
          <NavLink to="/" end onClick={close}>
            Home
          </NavLink>
          <a href="#ai-picks" onClick={close}>
            AI Picks
          </a>
          <a href="#library" onClick={close}>
            Library
          </a>
        </nav>

        <p className="header__panel-note">AI Gameopedia · Instant play</p>
      </div>
    </header>
  )
}
