import { useEffect, useId, useState } from 'react'
import { brand, heroContent, navLinks } from '../../content/site'

type HeaderProps = {
  className?: string
}

export function Header({ className = '' }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [ready, setReady] = useState(false)
  const menuId = useId()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      setReady(true)
      return
    }

    const frame = requestAnimationFrame(() => setReady(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header
      className={`cs-header ${ready ? 'is-ready' : ''} ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'is-open' : ''} ${className}`.trim()}
    >
      <div className="cs-header__inner">
        <a className="cs-stack cs-stack--gap-sm cs-link-plain" href="#home" onClick={closeMenu}>
          <span className="cs-brand-name">{brand.nameLine}</span>
          <span className="cs-brand-tag">{brand.tagline}</span>
        </a>

        <nav className="cs-header__nav" aria-label="Primary">
          <ul className="cs-row cs-row--nav">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a className="cs-nav-link" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a className="cs-header__cta cs-btn cs-btn--primary cs-nowrap" href={heroContent.enquireCta.href}>
          {heroContent.enquireCta.label}
          <span className="cs-btn__arrow" aria-hidden="true">
            ↗
          </span>
        </a>

        <button
          type="button"
          className="cs-header__toggle"
          aria-expanded={menuOpen}
          aria-controls={menuId}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="cs-header__toggle-lines" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </div>

      <div
        id={menuId}
        className="cs-header__panel"
        hidden={!menuOpen}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile">
          <ul className="cs-header__panel-list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a className="cs-menu-link" href={link.href} onClick={closeMenu}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          className="cs-btn cs-btn--primary cs-btn--block"
          href={heroContent.enquireCta.href}
          onClick={closeMenu}
        >
          {heroContent.enquireCta.label}
          <span className="cs-btn__arrow" aria-hidden="true">
            ↗
          </span>
        </a>
      </div>
    </header>
  )
}
