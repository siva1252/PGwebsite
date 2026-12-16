import { useRef } from 'react'
import { Link } from 'react-router'
import { useRiseIn } from '../../../animations/useRiseIn'
import { footerContent, navLinks } from '../../../content/site'
import { contact, mapsSearchUrl, telHref } from '../../../data/contact'
import { pgs, type Pg } from '../../../data/pgs'
import { Icon } from '../../Icon'
import './Footer.css'
import { FooterWordmark } from './FooterWordmark'

const YEAR = new Date().getFullYear()

export function Footer({ pg }: { pg: Pg }) {
  const footerRef = useRef<HTMLElement>(null)
  useRiseIn(footerRef)
  const { phone, email } = contact

  return (
    <footer ref={footerRef} className="cs-footer">
      <div className="cs-footer__inner">
        <div className="cs-footer__cols" data-rise="group">
          <nav aria-labelledby="footer-page">
            <h2 id="footer-page">{footerContent.pageHeading}</h2>
            <ul>
              {[...navLinks, footerContent.contactLink].map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-pgs">
            <h2 id="footer-pgs">{footerContent.pgsHeading}</h2>
            <ul>
              {pgs.map((item) => (
                <li key={item.slug}>
                  <Link to={`/pg/${item.slug}`} aria-current={item.slug === pg.slug ? 'page' : undefined}>
                    {item.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/">{footerContent.allPgsLabel}</Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2>{footerContent.contactHeading}</h2>
            <address>{pg.address}</address>
            <ul>
              {phone ? (
                <li>
                  <a href={telHref(phone)}>{phone}</a>
                </li>
              ) : null}
              {email ? (
                <li>
                  <a href={`mailto:${email}`}>{email}</a>
                </li>
              ) : null}
              <li>
                <a href={mapsSearchUrl(pg.mapsQuery)} target="_blank" rel="noopener noreferrer">
                  {footerContent.mapsLabel}
                  <span className="cs-visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <FooterWordmark name={pg.name} />

        <div className={`cs-footer__bottom${contact.whatsappNumber ? ' cs-footer__bottom--clear' : ''}`}>
          <p>
            © {YEAR} {pg.name}. All rights reserved.
          </p>
          <p>{pg.location}</p>
          <a className="cs-footer__top" href="#home">
            {footerContent.topLabel}
            <Icon name="arrowUp" />
          </a>
        </div>
      </div>
    </footer>
  )
}
