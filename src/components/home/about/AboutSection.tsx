import { useRef } from 'react'
import { useAboutAnimation } from '../../../animations/useAboutAnimation'
import { aboutContent } from '../../../content/site'
import { brandConfig } from '../../../data/brand'
import { BrandStatement } from '../../common/BrandStatement'
import { SectionHeading } from '../../common/SectionHeading'
import { SectionLabel } from '../../common/SectionLabel'
import { AboutContent } from './AboutContent'
import { AboutMedia } from './AboutMedia'

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  useAboutAnimation(sectionRef)

  return (
    <section id="about" ref={sectionRef} className="cs-about" aria-labelledby="about-heading">
      <div className="cs-about__inner">
        <header className="cs-about__intro" data-about="intro">
          <div data-about="eyebrow">
            <SectionLabel>{aboutContent.eyebrow}</SectionLabel>
          </div>
          <SectionHeading id="about-heading" lines={aboutContent.headingLines} />
        </header>

        <div className="cs-about__story" data-about="story">
          <AboutMedia variant="main" />
          <AboutContent />
          <a className="cs-text-link cs-about__cta" href={aboutContent.cta.href} data-about="copy">
            {aboutContent.cta.label}
            <span className="cs-btn__arrow" aria-hidden="true">
              ↗
            </span>
          </a>
          <AboutMedia variant="detail" />
        </div>

        <dl className="cs-about-facts" data-about="facts">
          <div className="cs-about-facts__item" data-about="fact">
            <dt className="cs-label">{aboutContent.facts.establishedLabel}</dt>
            <dd className="cs-about-facts__value">{brandConfig.establishedYear}</dd>
          </div>
          <div className="cs-about-facts__item" data-about="fact">
            <dt className="cs-label">{aboutContent.facts.ownerLabel}</dt>
            <dd className="cs-about-facts__value">{brandConfig.owner}</dd>
          </div>
          <div className="cs-about-facts__item" data-about="fact">
            <dt className="cs-label">{aboutContent.facts.securityLabel}</dt>
            <dd className="cs-about-facts__value cs-about-facts__value--text">
              {aboutContent.facts.securityValue}
            </dd>
          </div>
        </dl>

        <div className="cs-about__statement" data-about="statement">
          <div className="cs-about__divider" aria-hidden="true" data-about="divider" />
          <BrandStatement>{aboutContent.statement}</BrandStatement>
        </div>

        <aside className="cs-about__next" aria-label="Residences preview" data-about="next-wrap">
          <div data-about="next">
            <SectionLabel>{aboutContent.nextLabel}</SectionLabel>
          </div>
          <h3 className="cs-about__next-heading" data-about="next">
            {aboutContent.nextHeading}
          </h3>
          <p className="cs-body cs-about__next-text" data-about="next">
            {aboutContent.nextDescription}
          </p>
          <a className="cs-text-link" href={aboutContent.nextCta.href} data-about="next">
            {aboutContent.nextCta.label}
            <span className="cs-btn__arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        </aside>
      </div>
    </section>
  )
}
