import { useRef } from 'react'
import { useContactAnimation } from '../../animations/useContactAnimation'
import { propertyPageContent } from '../../content/site'
import { contactContent } from '../../data/contact'
import { formatPlace, type Property } from '../../data/properties'
import { SectionHeading } from '../common/SectionHeading'
import { SectionLabel } from '../common/SectionLabel'
import { EnquiryForm } from '../home/contact/EnquiryForm'
import '../home/contact/ContactSection.css'

type PropertyEnquiryProps = {
  property: Property
}

/** The homepage enquiry form and service, preset to this residence. */
export function PropertyEnquiry({ property }: PropertyEnquiryProps) {
  const sectionRef = useRef<HTMLElement>(null)
  useContactAnimation(sectionRef)
  const address = property.place.address ?? formatPlace(property.place)

  return (
    <section
      id="enquire"
      ref={sectionRef}
      className="cs-contact cs-pdp-enquiry"
      aria-labelledby="enquire-heading"
    >
      <div className="cs-contact__welcome">
        <div className="cs-contact__intro" data-contact="intro">
          <div data-contact="eyebrow">
            <SectionLabel>{propertyPageContent.enquiry.eyebrow}</SectionLabel>
          </div>
          <SectionHeading
            id="enquire-heading"
            className="cs-contact__heading"
            lines={['Interested in', `${property.name}?`]}
          />
          <p className="cs-body cs-contact__description" data-contact="description">
            {propertyPageContent.enquiry.description}
          </p>
        </div>

        <dl className="cs-contact-details">
          <div className="cs-contact-details__row" data-contact="detail">
            <dt className="cs-label">Residence</dt>
            <dd>{property.name}</dd>
          </div>
          {address || property.place.landmark ? (
            <div className="cs-contact-details__row" data-contact="detail">
              <dt className="cs-label">Location</dt>
              <dd>
                {address ? <span className="cs-contact-details__line">{address}</span> : null}
                {property.place.landmark ? (
                  <span className="cs-contact-details__line cs-contact-details__line--muted">
                    {property.place.landmark}
                  </span>
                ) : null}
              </dd>
            </div>
          ) : null}
        </dl>
      </div>

      <div className="cs-contact__panel" data-contact="panel">
        <div className="cs-contact__panel-inner">
          <header className="cs-contact__panel-head" data-contact="panel-head">
            <SectionLabel className="cs-contact__panel-label">{contactContent.formEyebrow}</SectionLabel>
            <SectionHeading
              as="h3"
              id="property-enquiry-heading"
              className="cs-contact__panel-heading"
              lines={contactContent.formHeadingLines}
            />
          </header>
          <EnquiryForm defaultPropertySlug={property.slug} />
        </div>
      </div>
    </section>
  )
}
