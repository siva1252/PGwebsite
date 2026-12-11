import { useLayoutEffect, useRef, type CSSProperties, type RefObject } from 'react'
import { Link } from 'react-router'
import { useFooterAnimation } from '../../../animations/useContactAnimation'
import { brandLine, footerContent, navLinks } from '../../../content/site'
import { contact, mapsSearchUrl, telHref } from '../../../data/contact'
import { pgs, type Pg } from '../../../data/pgs'
import './Footer.css'

const YEAR = new Date().getFullYear()

/**
 * Scales the wordmark so the PG name always spans the footer without being cut
 * off, whatever its length or the screen width. CSS gives a close first guess;
 * this corrects it once the display font has loaded and on every resize.
 */
function useFitWordmark(wrapRef: RefObject<HTMLDivElement | null>, textRef: RefObject<HTMLParagraphElement | null>) {
  useLayoutEffect(() => {
    const wrap = wrapRef.current
    const text = textRef.current
    if (!wrap || !text) return

    const fit = () => {
      text.style.fontSize = ''
      const available = wrap.clientWidth
      // The glyphs' own width; centred overflow would not show up in scrollWidth.
      const range = document.createRange()
      range.selectNodeContents(text)
      const needed = range.getBoundingClientRect().width
      if (!available || !needed) return
      const size = parseFloat(getComputedStyle(text).fontSize)
      text.style.fontSize = `${Math.floor(size * Math.min(1, (available * 0.98) / needed) * 100) / 100}px`
    }

    fit()
    document.fonts?.ready.then(fit)
    const observer = new ResizeObserver(fit)
    observer.observe(wrap)
    return () => observer.disconnect()
  }, [wrapRef, textRef])
}

export function Footer({ pg }: { pg: Pg }) {
  const footerRef = useRef<HTMLElement>(null)
  useFooterAnimation(footerRef)
  const { phone, email } = contact
  const wordmark = brandLine(pg)
  const wordmarkWrapRef = useRef<HTMLDivElement>(null)
  const wordmarkRef = useRef<HTMLParagraphElement>(null)
  useFitWordmark(wordmarkWrapRef, wordmarkRef)

  return (
    <footer ref={footerRef} className="cs-footer">
      <div className="cs-footer__inner">
        <div className="cs-footer__cols">
          <nav className="cs-footer__col" aria-labelledby="footer-explore" data-footer="col">
            <h2 className="cs-footer__heading" id="footer-explore">
              {footerContent.exploreHeading}
            </h2>
            <ul className="cs-footer__list">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a className="cs-footer__link" href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="cs-footer__col" aria-labelledby="footer-residences" data-footer="col">
            <h2 className="cs-footer__heading" id="footer-residences">
              {footerContent.pgsHeading}
            </h2>
            <ul className="cs-footer__list">
              {pgs.map((item) => (
                <li key={item.slug}>
                  <Link
                    className="cs-footer__link cs-footer__residence"
                    to={`/pg/${item.slug}`}
                    aria-current={item.slug === pg.slug ? 'page' : undefined}
                  >
                    <span>{item.name}</span>
                    <span className="cs-footer__meta">{item.location}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link className="cs-footer__link" to="/">
                  {footerContent.allPgsLabel}
                </Link>
              </li>
            </ul>
          </nav>

          <div className="cs-footer__col" data-footer="col">
            <h2 className="cs-footer__heading">{footerContent.contactHeading}</h2>
            <address className="cs-footer__address">
              {pg.name}
              <br />
              {pg.address}
            </address>
            <ul className="cs-footer__list cs-footer__list--tight">
              {phone ? (
                <li>
                  <a className="cs-footer__link" href={telHref(phone)}>
                    {phone}
                  </a>
                </li>
              ) : null}
              {email ? (
                <li>
                  <a className="cs-footer__link" href={`mailto:${email}`}>
                    {email}
                  </a>
                </li>
              ) : null}
              <li>
                <a className="cs-footer__link" href={mapsSearchUrl(pg.mapsQuery)} target="_blank" rel="noopener noreferrer">
                  {footerContent.mapsLabel}
                  <span className="cs-visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div ref={wordmarkWrapRef} className="cs-footer__wordmark-wrap" aria-hidden="true">
          <p
            ref={wordmarkRef}
            className="cs-footer__wordmark"
            data-footer="wordmark"
            style={{ '--cs-wordmark-chars': wordmark.length } as CSSProperties}
          >
            {wordmark}
          </p>
        </div>

        <span className="cs-footer__rule" data-footer="rule" aria-hidden="true" />

        <div className="cs-footer__bottom" data-footer="fade">
          <p>
            © {YEAR} {pg.name}. All rights reserved.
          </p>
          <p>{pg.location}</p>
          <a className="cs-footer__link cs-footer__top-link" href="#home">
            {footerContent.backToTop} <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
