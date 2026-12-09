import { useRef } from 'react'
import { useContactAnimation } from '../../../animations/useContactAnimation'
import { contactContent } from '../../../data/contact'
import { SectionHeading } from '../../common/SectionHeading'
import { SectionLabel } from '../../common/SectionLabel'
import { ContactDetails } from './ContactDetails'
import { ContactIntro } from './ContactIntro'
import { EnquiryForm } from './EnquiryForm'
import './ContactSection.css'

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null)
  useContactAnimation(sectionRef)

  return (
    <section id="contact" ref={sectionRef} className="cs-contact" aria-labelledby="contact-heading">
      <div className="cs-contact__welcome">
        <ContactIntro />
        <ContactDetails />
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
          <EnquiryForm />
        </div>
      </div>
    </section>
  )
}
