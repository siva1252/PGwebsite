import { useRef } from 'react'
import { useAboutAnimation } from '../../../animations/useAboutAnimation'
import { aboutContent } from '../../../content/site'
import type { Pg, Photo } from '../../../data/pgs'
import { BrandStatement } from '../../common/BrandStatement'
import { ImageReveal } from '../../common/ImageReveal'
import { SectionHeading } from '../../common/SectionHeading'
import { SectionLabel } from '../../common/SectionLabel'

function AboutMedia({ variant, photo, note }: { variant: 'main' | 'detail'; photo: Photo; note?: string }) {
  return (
    <div className={`cs-about-media cs-about-media--${variant}`} data-about={variant}>
      <ImageReveal
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        aspect="portrait"
        objectPosition={photo.position}
        note={note}
      />
    </div>
  )
}

export function AboutSection({ pg }: { pg: Pg }) {
  const sectionRef = useRef<HTMLElement>(null)
  useAboutAnimation(sectionRef)
  const content = aboutContent(pg)
  const [lead, secondary] = pg.about.paragraphs

  return (
    <section id="about" ref={sectionRef} className="cs-about" aria-labelledby="about-heading">
      <div className="cs-about__inner">
        <header className="cs-about__intro" data-about="intro">
          <div data-about="eyebrow">
            <SectionLabel>{content.eyebrow}</SectionLabel>
          </div>
          <SectionHeading id="about-heading" lines={pg.about.headingLines} />
        </header>

        <div className="cs-about__story" data-about="story">
          <AboutMedia variant="main" photo={pg.about.photos.main} note={content.photoNote} />
          <div className="cs-about-copy">
            <div data-about="copy">
              <SectionLabel>{content.storyLabel}</SectionLabel>
            </div>
            <h3 className="cs-about-copy__subhead" data-about="copy">
              {content.storyHeading}
            </h3>
            <p className="cs-body cs-about-copy__text cs-about-copy__text--lead" data-about="copy">
              {lead}
            </p>
            <p className="cs-body cs-about-copy__text" data-about="copy">
              {secondary}
            </p>
            {pg.about.nearby ? (
              <p className="cs-about-copy__location" data-about="copy">
                {pg.about.nearby}
              </p>
            ) : null}
          </div>
          <a className="cs-text-link cs-about__cta" href={content.cta.href} data-about="copy">
            {content.cta.label}
            <span className="cs-btn__arrow" aria-hidden="true">
              ↗
            </span>
          </a>
          <AboutMedia variant="detail" photo={pg.about.photos.detail} />
        </div>

        <dl className="cs-about-facts" data-about="facts">
          {pg.facts.map((fact) => (
            <div key={fact.label} className="cs-about-facts__item" data-about="fact">
              <dt className="cs-label">{fact.label}</dt>
              <dd
                className={`cs-about-facts__value${fact.value.length > 14 ? ' cs-about-facts__value--text' : ''}`}
              >
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="cs-about__statement" data-about="statement">
          <div className="cs-about__divider" aria-hidden="true" data-about="divider" />
          <BrandStatement>{content.statement}</BrandStatement>
        </div>

        <aside className="cs-about__next" aria-label="Rooms preview" data-about="next-wrap">
          <div data-about="next">
            <SectionLabel>{content.nextLabel}</SectionLabel>
          </div>
          <h3 className="cs-about__next-heading" data-about="next">
            {content.nextHeading}
          </h3>
          <p className="cs-body cs-about__next-text" data-about="next">
            {content.nextDescription}
          </p>
          <a className="cs-text-link" href={content.nextCta.href} data-about="next">
            {content.nextCta.label}
            <span className="cs-btn__arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        </aside>
      </div>
    </section>
  )
}
