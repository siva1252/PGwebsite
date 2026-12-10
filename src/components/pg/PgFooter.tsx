import { Link } from 'react-router'
import { contact, telHref, whatsappUrl } from '../../data/contact'
import { pgs, type Pg } from '../../data/pgs'
import { Icon } from '../Icon'
import { sections } from '../../data/sections'

const YEAR = new Date().getFullYear()

export function PgFooter({ pg }: { pg: Pg }) {
  const others = pgs.filter((item) => item.slug !== pg.slug)

  return (
    <footer className="cs-footer" data-anim="footer">
      <div className="cs-container cs-footer__grid">
        <div data-anim-col>
          <p className="cs-footer__brand">{pg.name}</p>
          <p className="cs-footer__text">{pg.address}</p>
        </div>
        <nav aria-label="Page sections" data-anim-col>
          <p className="cs-footer__heading">On this page</p>
          <ul className="cs-footer__list">
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Our other PGs" data-anim-col>
          <p className="cs-footer__heading">Our other PGs</p>
          <ul className="cs-footer__list">
            {others.map((item) => (
              <li key={item.slug}>
                <Link to={`/pg/${item.slug}`}>{item.name}</Link>
              </li>
            ))}
            <li>
              <Link to="/">View all PGs</Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="cs-container">
        <hr className="cs-footer__rule" data-anim-rule />
        <p className="cs-footer__note" data-anim-bottom>
        © {YEAR} {pg.name}. Photos are for illustration.
        </p>
      </div>
    </footer>
  )
}

/** Phone-only bar with the three things people most want: call, WhatsApp, enquire. */
export function MobileActions({ pg }: { pg: Pg }) {
  return (
    <div className="cs-mobile-actions">
      {contact.phone && (
        <a href={telHref(contact.phone)} className="cs-mobile-actions__item">
          <Icon name="phone" /> Call
        </a>
      )}
      {contact.whatsappNumber && (
        <a
          href={whatsappUrl(contact.whatsappNumber, `Hi, I would like to know more about ${pg.name}.`)}
          className="cs-mobile-actions__item"
          target="_blank"
          rel="noreferrer"
        >
          <Icon name="whatsapp" /> WhatsApp
        </a>
      )}
      <a href="#contact" className="cs-mobile-actions__item cs-mobile-actions__item--primary">
        Book now
      </a>
    </div>
  )
}
