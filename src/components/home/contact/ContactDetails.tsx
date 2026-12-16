import { contactContent } from '../../../content/site'
import { contact, mapsSearchUrl, telHref } from '../../../data/contact'
import type { Pg } from '../../../data/pgs'

export function ContactDetails({ pg }: { pg: Pg }) {
  const { phone, email } = contact

  return (
    <div className="cs-contact-details">
      <address>
        <strong>{pg.name}</strong>
        <span>{pg.address}</span>
        {phone ? <a href={telHref(phone)}>{phone}</a> : null}
        {email ? <a href={`mailto:${email}`}>{email}</a> : null}
      </address>
      <a href={mapsSearchUrl(pg.mapsQuery)} target="_blank" rel="noopener noreferrer">
        {contactContent.directionsLabel}
        <span className="cs-visually-hidden"> (opens in a new tab)</span>
      </a>
      {pg.mapNote ? <p>{pg.mapNote}</p> : null}
    </div>
  )
}
