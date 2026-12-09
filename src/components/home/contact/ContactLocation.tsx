import { useRef } from 'react'
import { useLocationAnimation } from '../../../animations/useContactAnimation'
import {
  contact,
  formatLocality,
  locationContent,
  mapsEmbedUrl,
  mapsSearchUrl,
  type ContactLocation as Location,
} from '../../../data/contact'
import { SectionLabel } from '../../common/SectionLabel'
import './ContactSection.css'

type ContactLocationProps = {
  /** Defaults to the brand address; pass a property's location to reuse on detail pages. */
  location?: Location
  heading?: string
  id?: string
}

export function ContactLocation({
  location = contact.location,
  heading = locationContent.heading,
  id = 'location',
}: ContactLocationProps) {
  const sectionRef = useRef<HTMLElement>(null)
  useLocationAnimation(sectionRef)
  const headingId = `${id}-heading`
  const verified = Boolean(location.mapEmbedUrl)

  return (
    <section id={id} ref={sectionRef} className="cs-location" aria-labelledby={headingId}>
      <div className="cs-location__inner">
        <figure className="cs-location__map-wrap">
          <div className="cs-location__map-frame" data-location="map">
            <iframe
              className="cs-location__map"
              src={mapsEmbedUrl(location)}
              title={`Map of ${location.landmark}, ${location.area}, ${location.city}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          {verified ? null : (
            <figcaption className="cs-location__map-note">{locationContent.mapNote}</figcaption>
          )}
        </figure>

        <div className="cs-location__copy">
          <div data-location="copy">
            <SectionLabel>{locationContent.eyebrow}</SectionLabel>
          </div>
          <h2 id={headingId} className="cs-location__heading" data-location="copy">
            {heading}
          </h2>
          <address className="cs-location__address" data-location="copy">
            <span>{location.landmark}</span>
            <span>{formatLocality(location)}</span>
          </address>
          <a
            className="cs-text-link"
            href={mapsSearchUrl(location)}
            target="_blank"
            rel="noopener noreferrer"
            data-location="copy"
          >
            {locationContent.directionsLabel}
            <span className="cs-btn__arrow" aria-hidden="true">
              ↗
            </span>
            <span className="cs-visually-hidden"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  )
}
