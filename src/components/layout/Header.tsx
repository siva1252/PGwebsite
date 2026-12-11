import { useCallback, useEffect, useId, useRef, useState, type FocusEvent, type PointerEvent } from 'react'
import { Link } from 'react-router'
import { allPgsLabel, brandLine, brandTag, enquireCta, navLinks } from '../../content/site'
import type { Pg } from '../../data/pgs'
import { useActiveSection } from '../../hooks/useActiveSection'

const SECTION_IDS = navLinks.map((link) => link.href.slice(1))
const SECTION_ALIASES = { location: 'contact' }

const navLinkFrom = (target: EventTarget | null) =>
  target instanceof Element ? target.closest<HTMLElement>('.cs-nav-link') : null

export function Header({ pg }: { pg: Pg }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [ready, setReady] = useState(false)
  const menuId = useId()
  const navListRef = useRef<HTMLUListElement>(null)
  const indicatorRef = useRef<HTMLSpanElement>(null)
  const hoveredRef = useRef<HTMLElement | null>(null)
  const focusedRef = useRef<HTMLElement | null>(null)
  const pointerPressRef = useRef(false)

  const activeSection = useActiveSection(SECTION_IDS, { aliases: SECTION_ALIASES })
  const activeHref = activeSection ? `#${activeSection}` : null

  const placeIndicator = useCallback(() => {
    const bar = indicatorRef.current
    const list = navListRef.current
    if (!bar || !list) return

    const target =
      hoveredRef.current ??
      focusedRef.current ??
      list.querySelector<HTMLElement>('.cs-nav-link[aria-current]')

    if (!target) {
      bar.classList.remove('is-visible')
      return
    }

    // Appearing from hidden: snap into place, then glide on later moves.
    const appearing = !bar.classList.contains('is-visible')
    if (appearing) bar.classList.add('is-snapping')
    // Rects keep sub-pixel precision that offsetLeft/offsetWidth round away.
    const from = list.getBoundingClientRect()
    const to = target.getBoundingClientRect()
    bar.style.transform = `translateX(${to.left - from.left}px) scaleX(${to.width})`
    bar.classList.add('is-visible')
    if (appearing) {
      requestAnimationFrame(() =>
        requestAnimationFrame(() => bar.classList.remove('is-snapping')),
      )
    }
  }, [])

  useEffect(() => {
    placeIndicator()
  }, [activeHref, placeIndicator])

  useEffect(() => {
    const list = navListRef.current
    if (!list) return
    const observer = new ResizeObserver(() => placeIndicator())
    observer.observe(list)
    return () => observer.disconnect()
  }, [placeIndicator])

  const onNavPointerOver = (event: PointerEvent<HTMLUListElement>) => {
    const link = navLinkFrom(event.target)
    if (!link || link === hoveredRef.current) return
    hoveredRef.current = link
    placeIndicator()
  }

  const onNavPointerLeave = () => {
    hoveredRef.current = null
    placeIndicator()
  }

  const onNavPointerDown = () => {
    // Focus from a press lands synchronously; Safari never focuses links on click.
    pointerPressRef.current = true
    requestAnimationFrame(() => {
      pointerPressRef.current = false
    })
  }

  const onNavFocus = (event: FocusEvent<HTMLUListElement>) => {
    // Clicks also focus links; only keyboard focus should hold the indicator.
    focusedRef.current = pointerPressRef.current ? null : navLinkFrom(event.target)
    pointerPressRef.current = false
    placeIndicator()
  }

  const onNavBlur = (event: FocusEvent<HTMLUListElement>) => {
    if (event.currentTarget.contains(event.relatedTarget as Node | null)) return
    focusedRef.current = null
    placeIndicator()
  }

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    // Two frames so the hidden state is painted before the entrance transition starts.
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => setReady(true))
    })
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
      className={`cs-header ${ready ? 'is-ready' : ''} ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'is-open' : ''}`.trim()}
    >
      <div className="cs-header__inner">
        <a className="cs-stack cs-stack--gap-sm cs-link-plain" href="#home" onClick={closeMenu}>
          <span className="cs-brand-name">{brandLine(pg)}</span>
          <span className="cs-brand-tag">{brandTag}</span>
        </a>

        <nav className="cs-header__nav" aria-label="Primary">
          <ul
            ref={navListRef}
            className="cs-row cs-row--nav cs-header__nav-list"
            onPointerOver={onNavPointerOver}
            onPointerLeave={onNavPointerLeave}
            onPointerDown={onNavPointerDown}
            onFocus={onNavFocus}
            onBlur={onNavBlur}
          >
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  className="cs-nav-link"
                  href={link.href}
                  aria-current={link.href === activeHref ? 'location' : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <Link className="cs-nav-link" to="/">
                {allPgsLabel}
              </Link>
            </li>
            <li className="cs-nav-indicator-track" aria-hidden="true">
              <span ref={indicatorRef} className="cs-nav-indicator" />
            </li>
          </ul>
        </nav>

        <a className="cs-header__cta cs-btn cs-btn--primary cs-nowrap" href={enquireCta.href}>
          {enquireCta.label}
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
                <a
                  className="cs-menu-link"
                  href={link.href}
                  aria-current={link.href === activeHref ? 'location' : undefined}
                  onClick={closeMenu}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <Link className="cs-menu-link" to="/">
                {allPgsLabel}
              </Link>
            </li>
          </ul>
        </nav>
        <a className="cs-btn cs-btn--primary cs-btn--block" href={enquireCta.href} onClick={closeMenu}>
          {enquireCta.label}
          <span className="cs-btn__arrow" aria-hidden="true">
            ↗
          </span>
        </a>
      </div>
    </header>
  )
}
