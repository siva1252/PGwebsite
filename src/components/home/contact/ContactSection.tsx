import { useRef } from 'react'
import { useRiseIn } from '../../../animations/useRiseIn'
import { contactContent } from '../../../content/site'
import { mapsEmbedUrl } from '../../../data/contact'
import type { Pg } from '../../../data/pgs'
import { ContactDetails } from './ContactDetails'
import { EnquiryForm, type RoomRequest } from './EnquiryForm'
import './ContactSection.css'

/** Last section of a PG page: the map and address on one side, the enquiry form on the other. */
export function ContactSection({ pg, roomRequest }: { pg: Pg; roomRequest: RoomRequest | null }) {
  const sectionRef = useRef<HTMLElement>(null)
  useRiseIn(sectionRef)

  return (
    <section id="contact" ref={sectionRef} className="cs-contact" aria-labelledby="contact-heading">
      <div className="cs-contact__inner">
        <h2 id="contact-heading" className="cs-section-heading">
          {contactContent.heading}
        </h2>
        <p className="cs-contact__intro">{contactContent.description(pg)}</p>

        <div className="cs-contact__split" data-rise>
          <div className="cs-contact__place">
            <iframe
              className="cs-contact__map"
              src={mapsEmbedUrl(pg.mapsQuery)}
              title={`Map of ${pg.name}, ${pg.location}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <ContactDetails pg={pg} />
          </div>
          <EnquiryForm pg={pg} roomRequest={roomRequest} />
        </div>
      </div>
    </section>
  )
}
