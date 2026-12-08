import { aboutContent } from '../../../content/site'
import { useInView } from '../../../hooks/useInView'
import { BrandStatement } from '../../common/BrandStatement'
import { SectionHeading } from '../../common/SectionHeading'
import { SectionLabel } from '../../common/SectionLabel'
import { AboutContent } from './AboutContent'
import { AboutMedia } from './AboutMedia'

export function AboutSection() {
  const { ref, isInView } = useInView<HTMLElement>()

  return (
    <section
      id="about"
      ref={ref}
      className={`cs-about ${isInView ? 'is-inview' : ''}`.trim()}
      aria-labelledby="about-heading"
    >
      <div className="cs-about__inner">
        <header className="cs-about__intro">
          <SectionLabel className="cs-reveal cs-reveal-1">{aboutContent.eyebrow}</SectionLabel>
          <SectionHeading
            id="about-heading"
            className="cs-about__heading"
            lines={aboutContent.headingLines}
          />
        </header>

        <div className="cs-about__story">
          <AboutMedia />
          <AboutContent />
          <a className="cs-text-link cs-about__cta cs-reveal cs-reveal-5" href={aboutContent.cta.href}>
            {aboutContent.cta.label}
            <span className="cs-btn__arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        </div>

        <div className="cs-about__statement">
          <div className="cs-about__divider" aria-hidden="true" />
          <BrandStatement>{aboutContent.statement}</BrandStatement>
        </div>

        <aside className="cs-about__next" aria-label="Residences preview">
          <SectionLabel className="cs-reveal cs-reveal-1">{aboutContent.nextLabel}</SectionLabel>
          <h3 className="cs-about__next-heading cs-reveal cs-reveal-2">{aboutContent.nextHeading}</h3>
          <p className="cs-body cs-about__next-text cs-reveal cs-reveal-3">
            {aboutContent.nextDescription}
          </p>
          <a className="cs-text-link cs-reveal cs-reveal-4" href={aboutContent.nextCta.href}>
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
