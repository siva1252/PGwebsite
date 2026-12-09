import { contact, formatLocality, showMissingContactConfig, telHref } from '../../../data/contact'

function MissingValue({ variable }: { variable: string }) {
  return (
    <span className="cs-contact-details__missing">
      Not configured — set <code>{variable}</code>
    </span>
  )
}

export function ContactDetails() {
  const { phone, email, location } = contact

  return (
    <dl className="cs-contact-details">
      <div className="cs-contact-details__row" data-contact="detail">
        <dt className="cs-label">Visit us</dt>
        <dd>
          <span className="cs-contact-details__line">{formatLocality(location)}</span>
          <span className="cs-contact-details__line cs-contact-details__line--muted">
            {location.landmark}
          </span>
        </dd>
      </div>

      {phone || showMissingContactConfig ? (
        <div className="cs-contact-details__row" data-contact="detail">
          <dt className="cs-label">Phone</dt>
          <dd>
            {phone ? (
              <a className="cs-contact-details__link" href={telHref(phone)}>
                {phone}
              </a>
            ) : (
              <MissingValue variable="VITE_CONTACT_PHONE" />
            )}
          </dd>
        </div>
      ) : null}

      {email || showMissingContactConfig ? (
        <div className="cs-contact-details__row" data-contact="detail">
          <dt className="cs-label">Email</dt>
          <dd>
            {email ? (
              <a className="cs-contact-details__link" href={`mailto:${email}`}>
                {email}
              </a>
            ) : (
              <MissingValue variable="VITE_CONTACT_EMAIL" />
            )}
          </dd>
        </div>
      ) : null}
    </dl>
  )
}
