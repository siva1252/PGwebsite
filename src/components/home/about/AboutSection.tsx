import { useRef } from 'react'
import { useRiseIn } from '../../../animations/useRiseIn'
import { aboutContent } from '../../../content/site'
import type { Pg } from '../../../data/pgs'
import { ImageReveal } from '../../common/ImageReveal'
import { SectionHeading } from '../../common/SectionHeading'
import { Icon } from '../../Icon'
import type { StartBooking } from '../../pg/PgHero'

/** Who runs the PG and what it is like: the story and visit button beside two photos, then plain facts. */
export function AboutSection({ pg, onBook }: { pg: Pg; onBook: StartBooking }) {
  const sectionRef = useRef<HTMLElement>(null)
  useRiseIn(sectionRef)
  const { headingLines, paragraphs, nearby, photos } = pg.about

  return (
    <section id="about" ref={sectionRef} className="cs-about" aria-labelledby="about-heading">
      <div className="cs-about__inner">
        <div className="cs-about__main">
          <div className="cs-about__story">
            <div data-rise="lines">
              <SectionHeading id="about-heading" lines={headingLines} />
            </div>
            <div className="cs-about__copy" data-rise="group">
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {nearby ? <p>{nearby}</p> : null}
              <div className="cs-about__action">
                <button type="button" className="cs-btn cs-btn--primary" onClick={() => onBook({ mode: 'visit' })}>
                  <Icon name="calendar" />
                  {aboutContent.visitLabel}
                </button>
              </div>
            </div>
          </div>

          <div className="cs-about__photos" data-rise="wipe">
            {[photos.main, photos.detail].map((photo) => (
              <ImageReveal
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                objectPosition={photo.position}
              />
            ))}
            <p className="cs-about__photo-note">{aboutContent.photoNote}</p>
          </div>
        </div>

        <dl className="cs-about__facts" data-rise="group">
          {pg.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
