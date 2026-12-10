import { useEffect, useState } from 'react'
import { contact, telHref } from '../../data/contact'
import type { Pg } from '../../data/pgs'
import { sections } from '../../data/sections'
import { useActiveSection } from '../../hooks/useActiveSection'
import { Icon } from '../Icon'

const sectionIds = sections.map((section) => section.id)

export function PgHeader({ pg }: { pg: Pg }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(sectionIds)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const solid = scrolled || open

  return (
    <header className={`cs-header${solid ? ' is-solid' : ''}`} data-anim="header">
      <div className="cs-header__inner">
        <a href="#home" className="cs-header__brand" onClick={() => setOpen(false)}>
          {pg.name}
        </a>

        <nav className="cs-header__nav" aria-label={`${pg.name} sections`}>
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="cs-header__link"
              aria-current={active === section.id ? 'location' : undefined}
            >
              {section.label}
            </a>
          ))}
        </nav>

        <div className="cs-header__actions">
          {contact.phone ? (
            <a className="cs-btn cs-btn--primary cs-btn--sm" href={telHref(contact.phone)}>
              <Icon name="phone" />
              Call now
            </a>
          ) : (
            <a className="cs-btn cs-btn--primary cs-btn--sm" href="#contact">
              Book now
            </a>
          )}
          <button
            type="button"
            className="cs-header__menu"
            aria-expanded={open}
            aria-controls="cs-mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name={open ? 'close' : 'menu'} />
            <span className="cs-visually-hidden">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      <nav
        id="cs-mobile-nav"
        className="cs-mobile-nav"
        hidden={!open}
        aria-label={`${pg.name} sections`}
      >
        {sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className="cs-mobile-nav__link"
            aria-current={active === section.id ? 'location' : undefined}
            onClick={() => setOpen(false)}
          >
            {section.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
