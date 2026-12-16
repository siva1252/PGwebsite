import { useRef, useState } from 'react'
import { useRiseIn } from '../../../animations/useRiseIn'
import { contactContent } from '../../../content/site'
import { mapsEmbedUrl } from '../../../data/contact'
import type { Pg } from '../../../data/pgs'
import { SectionHeading } from '../../common/SectionHeading'
import { Icon } from '../../Icon'
import { ContactDetails } from './ContactDetails'
import { EnquiryForm, type RoomRequest } from './EnquiryForm'
import './ContactSection.css'

/** Last section of a PG page: the map and address on one side, the enquiry form on the other. */
export function ContactSection({ pg, roomRequest }: { pg: Pg; roomRequest: RoomRequest | null }) {
  const sectionRef = useRef<HTMLElement>(null)
  useRiseIn(sectionRef)
  const [mapLoaded, setMapLoaded] = useState(false)

  return (
    <section id="contact" ref={sectionRef} className="cs-contact" aria-labelledby="contact-heading">
      <div className="cs-contact__inner">
        <div data-rise="lines">
          <SectionHeading id="contact-heading" lines={[contactContent.heading]} />
        </div>
        <p className="cs-contact__intro" data-rise>{contactContent.description(pg)}</p>

        <div className="cs-contact__split">
          <div className="cs-contact__place">
            <div className="cs-contact__map-wrap" data-rise="wipe">
              <div className={`cs-contact__map${mapLoaded ? ' is-loaded' : ''}`} data-reveal="frame">
                <Icon name="pin" className="cs-icon cs-contact__pin" />
                <iframe
                  src={mapsEmbedUrl(pg.mapsQuery)}
                  title={`Map of ${pg.name}, ${pg.location}`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  onLoad={() => setMapLoaded(true)}
                />
              </div>
            </div>
            <div data-rise>
              <ContactDetails pg={pg} />
            </div>
          </div>
          <EnquiryForm pg={pg} roomRequest={roomRequest} />
        </div>
      </div>
    </section>
  )
}
