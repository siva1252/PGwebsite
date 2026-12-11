import { useRef } from 'react'
import { useLocationAnimation } from '../../../animations/useContactAnimation'
import { locationContent } from '../../../content/site'
import { mapsEmbedUrl, mapsSearchUrl } from '../../../data/contact'
import type { Pg } from '../../../data/pgs'
import { SectionLabel } from '../../common/SectionLabel'
import './ContactSection.css'

export function ContactLocation({ pg }: { pg: Pg }) {
  const sectionRef = useRef<HTMLElement>(null)
  useLocationAnimation(sectionRef)

  return (
    <section id="location" ref={sectionRef} className="cs-location" aria-labelledby="location-heading">
      <div className="cs-location__inner">
        <figure className="cs-location__map-wrap">
          <div className="cs-location__map-frame" data-location="map">
            <iframe
              className="cs-location__map"
              src={mapsEmbedUrl(pg.mapsQuery)}
              title={`Map of ${pg.name}, ${pg.location}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          {pg.mapNote ? <figcaption className="cs-location__map-note">{pg.mapNote}</figcaption> : null}
        </figure>

        <div className="cs-location__copy">
          <div data-location="copy">
            <SectionLabel>{locationContent.eyebrow}</SectionLabel>
          </div>
          <h2 id="location-heading" className="cs-location__heading" data-location="copy">
            {locationContent.heading(pg)}
          </h2>
          <address className="cs-location__address" data-location="copy">
            <span>{pg.name}</span>
            <span>{pg.address}</span>
          </address>
          <a
            className="cs-text-link"
            href={mapsSearchUrl(pg.mapsQuery)}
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
