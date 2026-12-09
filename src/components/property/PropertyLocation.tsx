import { propertyPageContent } from '../../content/site'
import {
  formatPlace,
  placeDirectionsUrl,
  placeEmbedUrl,
  placeMapUrl,
  type Property,
} from '../../data/properties'
import { SectionLabel } from '../common/SectionLabel'
import '../home/contact/ContactSection.css'

type PropertyLocationProps = {
  property: Property
}

const copy = propertyPageContent.location

function ExternalLink({ href, children }: { href: string; children: string }) {
  return (
    <a className="cs-text-link" href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="cs-btn__arrow" aria-hidden="true">
        ↗
      </span>
      <span className="cs-visually-hidden"> (opens in a new tab)</span>
    </a>
  )
}

/** Shows only the location facts this residence has verified; missing fields are left out. */
export function PropertyLocation({ property }: PropertyLocationProps) {
  const { place } = property
  const address = place.address ?? formatPlace(place)
  const embedUrl = placeEmbedUrl(place)
  const mapUrl = placeMapUrl(place)
  const directionsUrl = placeDirectionsUrl(place)
  const { nearbyPlaces } = place

  if (!address && !place.landmark && !embedUrl && nearbyPlaces.length === 0) return null

  return (
    <section id="location" className="cs-pdp-section" aria-labelledby="location-heading">
      <div className="cs-pdp__container cs-pdp-location">
        <div className="cs-pdp-location__info" data-pdp="reveal">
          <SectionLabel>{copy.eyebrow}</SectionLabel>
          <h2 id="location-heading" className="cs-pdp-location__heading">
            {copy.heading}
          </h2>

          <dl className="cs-pdp-location__facts">
            {address ? (
              <div className="cs-pdp-location__fact">
                <dt className="cs-label">{copy.addressLabel}</dt>
                <dd>
                  <address>{address}</address>
                </dd>
              </div>
            ) : null}
            {place.landmark ? (
              <div className="cs-pdp-location__fact">
                <dt className="cs-label">{copy.landmarkLabel}</dt>
                <dd>{place.landmark}</dd>
              </div>
            ) : null}
          </dl>

          {place.summary ? <p className="cs-body cs-pdp-location__summary">{place.summary}</p> : null}

          {directionsUrl || mapUrl ? (
            <div className="cs-pdp-location__links">
              {directionsUrl ? (
                <ExternalLink href={directionsUrl}>{copy.directionsLabel}</ExternalLink>
              ) : null}
              {mapUrl ? <ExternalLink href={mapUrl}>{copy.mapLabel}</ExternalLink> : null}
            </div>
          ) : null}
        </div>

        <div className="cs-pdp-location__aside">
          {embedUrl ? (
            <figure className="cs-pdp-location__map" data-pdp="media">
              <div className="cs-location__map-frame">
                <iframe
                  className="cs-location__map"
                  src={embedUrl}
                  title={`Map near ${property.name}${property.location ? `, ${property.location}` : ''}`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              {place.mapNote ? (
                <figcaption className="cs-location__map-note">{place.mapNote}</figcaption>
              ) : null}
            </figure>
          ) : null}

          {nearbyPlaces.length > 0 ? (
            <div className="cs-pdp-location__nearby" data-pdp="reveal">
              <h3 className="cs-pdp-location__subhead">{copy.nearbyHeading}</h3>
              <ul className="cs-pdp-location__places">
                {nearbyPlaces.map((nearby) => (
                  <li key={nearby.name} className="cs-pdp-location__place">
                    <span className="cs-pdp-location__place-name">{nearby.name}</span>
                    {nearby.kind || nearby.distance || nearby.travelTime ? (
                      <span className="cs-pdp-location__place-meta">
                        {[nearby.kind, nearby.distance, nearby.travelTime].filter(Boolean).join(' · ')}
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
