import { contactContent } from '../../../data/contact'
import { SectionHeading } from '../../common/SectionHeading'
import { SectionLabel } from '../../common/SectionLabel'

export function ContactIntro() {
  return (
    <header className="cs-contact__intro" data-contact="intro">
      <div data-contact="eyebrow">
        <SectionLabel>{contactContent.eyebrow}</SectionLabel>
      </div>
      <SectionHeading id="contact-heading" className="cs-contact__heading" lines={contactContent.headingLines} />
      <p className="cs-body cs-contact__description" data-contact="description">
        {contactContent.description}
      </p>
    </header>
  )
}
