import { propertyPageContent } from '../../content/site'
import type { Property } from '../../data/properties'
import { SectionLabel } from '../common/SectionLabel'

type PropertyIntroductionProps = {
  property: Property
}

/** Renders only verified, property-specific copy; without it the section is left out. */
export function PropertyIntroduction({ property }: PropertyIntroductionProps) {
  const { introduction, place } = property
  if (!introduction) return null
  const area = [place.locality, place.city].filter(Boolean).join(' · ')

  return (
    <section
      className="cs-pdp-section cs-pdp-section--white"
      aria-labelledby="introduction-heading"
    >
      <div className="cs-pdp__container cs-pdp-intro">
        <div className="cs-pdp-intro__lead" data-pdp="reveal">
          <SectionLabel>{propertyPageContent.introduction.eyebrow}</SectionLabel>
          <h2 id="introduction-heading" className="cs-pdp-intro__heading">
            {introduction.heading}
          </h2>
          {area ? <p className="cs-label cs-pdp-intro__area">{area}</p> : null}
        </div>
        <div className="cs-pdp-intro__copy" data-pdp="reveal">
          {introduction.paragraphs.map((paragraph) => (
            <p key={paragraph} className="cs-body">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
