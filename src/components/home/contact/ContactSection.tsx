import { useRef } from 'react'
import { useContactAnimation } from '../../../animations/useContactAnimation'
import { contactContent } from '../../../content/site'
import type { Pg } from '../../../data/pgs'
import { SectionHeading } from '../../common/SectionHeading'
import { SectionLabel } from '../../common/SectionLabel'
import { ContactDetails } from './ContactDetails'
import { EnquiryForm, type RoomRequest } from './EnquiryForm'
import './ContactSection.css'

export function ContactSection({ pg, roomRequest }: { pg: Pg; roomRequest: RoomRequest | null }) {
  const sectionRef = useRef<HTMLElement>(null)
  useContactAnimation(sectionRef)

  return (
    <section id="contact" ref={sectionRef} className="cs-contact" aria-labelledby="contact-heading">
      <div className="cs-contact__welcome">
        <header className="cs-contact__intro" data-contact="intro">
          <div data-contact="eyebrow">
            <SectionLabel>{contactContent.eyebrow}</SectionLabel>
          </div>
          <SectionHeading id="contact-heading" className="cs-contact__heading" lines={contactContent.headingLines} />
          <p className="cs-body cs-contact__description" data-contact="description">
            {contactContent.description(pg)}
          </p>
        </header>
        <ContactDetails pg={pg} />
        <p className="cs-contact__closing" data-contact="closing">
          {contactContent.closing}
        </p>
      </div>

      <div className="cs-contact__panel" data-contact="panel">
        <div className="cs-contact__panel-inner">
          <header className="cs-contact__panel-head" data-contact="panel-head">
            <SectionLabel className="cs-contact__panel-label">{contactContent.formEyebrow}</SectionLabel>
            <SectionHeading
              as="h3"
              id="enquiry-heading"
              className="cs-contact__panel-heading"
              lines={contactContent.formHeadingLines}
            />
          </header>
          <EnquiryForm pg={pg} roomRequest={roomRequest} />
        </div>
      </div>
    </section>
  )
}
