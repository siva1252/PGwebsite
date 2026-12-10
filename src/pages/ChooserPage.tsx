import { useRef } from 'react'
import { Link } from 'react-router'
import { usePageAnimation } from '../animations/usePageAnimation'
import { Icon } from '../components/Icon'
import { MaskedLine } from '../components/MaskedLine'
import { contact, telHref } from '../data/contact'
import { pgs } from '../data/pgs'
import { usePageMeta } from '../hooks/usePageMeta'

/** `/` — pick one of the PGs. One tap per PG, nothing else competing for attention. */
export function ChooserPage() {
  const scope = useRef<HTMLElement>(null)
  usePageAnimation(scope)
  usePageMeta({
    title: 'PG Accommodation in Pune, Maharashtra | Choose your PG',
    description: `Choose from ${pgs.length} PGs in Pune, Maharashtra: rooms, food, facilities, bookings and visits.`,
  })

  return (
    <main ref={scope} className="cs-chooser">
      <div className="cs-chooser__panel" data-anim="hero">
        <p className="cs-eyebrow" data-anim-item>
          Pune · Maharashtra
        </p>
        <h1 className="cs-chooser__title">
          <MaskedLine>Choose your PG</MaskedLine>
        </h1>
        <p className="cs-chooser__lead" data-anim-item>
          Tap a PG to see its rooms, food and facilities.
        </p>

        <ul className="cs-chooser__list">
          {pgs.map((pg) => (
            <li key={pg.slug} data-anim-item>
              <Link className="cs-pg-option" to={`/pg/${pg.slug}`}>
                <span className="cs-pg-option__frame" data-anim-photo>
                <img
                  className="cs-pg-option__photo"
                  src={pg.hero.src}
                  alt=""
                  width="96"
                  height="96"
                  style={{ objectPosition: pg.hero.position }}
                />
                </span>
                <span className="cs-pg-option__text">
                  <span className="cs-pg-option__name">{pg.name}</span>
                  <span className="cs-pg-option__meta">{pg.location}</span>
                </span>
                <Icon name="arrow" className="cs-icon cs-pg-option__arrow" />
              </Link>
            </li>
          ))}
        </ul>

        {contact.phone && (
          <p className="cs-chooser__help" data-anim-item>
            Not sure which one? Call us on <a href={telHref(contact.phone)}>{contact.phone}</a>
          </p>
        )}
      </div>
    </main>
  )
}
