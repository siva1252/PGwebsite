import { contact, telHref } from '../../../data/contact'
import type { Pg } from '../../../data/pgs'

export function ContactDetails({ pg }: { pg: Pg }) {
  const { phone, email } = contact

  return (
    <dl className="cs-contact-details">
      <div className="cs-contact-details__row" data-contact="detail">
        <dt className="cs-label">Visit us</dt>
        <dd>
          <span className="cs-contact-details__line">{pg.name}</span>
          <span className="cs-contact-details__line cs-contact-details__line--muted">{pg.address}</span>
        </dd>
      </div>

      {phone ? (
        <div className="cs-contact-details__row" data-contact="detail">
          <dt className="cs-label">Phone</dt>
          <dd>
            <a className="cs-contact-details__link" href={telHref(phone)}>
              {phone}
            </a>
          </dd>
        </div>
      ) : null}

      {email ? (
        <div className="cs-contact-details__row" data-contact="detail">
          <dt className="cs-label">Email</dt>
          <dd>
            <a className="cs-contact-details__link" href={`mailto:${email}`}>
              {email}
            </a>
          </dd>
        </div>
      ) : null}
    </dl>
  )
}
