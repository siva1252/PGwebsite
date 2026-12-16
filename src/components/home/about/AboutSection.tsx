import { useRef } from 'react'
import { useRiseIn } from '../../../animations/useRiseIn'
import { aboutContent } from '../../../content/site'
import type { Pg } from '../../../data/pgs'
import { ImageReveal } from '../../common/ImageReveal'
import { SectionHeading } from '../../common/SectionHeading'
import type { StartBooking } from '../../pg/PgHero'

/** Who runs the PG and what it is like: heading and story, two photos, then plain facts. */
export function AboutSection({ pg, onBook }: { pg: Pg; onBook: StartBooking }) {
  const sectionRef = useRef<HTMLElement>(null)
  useRiseIn(sectionRef)
  const { headingLines, paragraphs, nearby, photos } = pg.about

  return (
    <section id="about" ref={sectionRef} className="cs-about" aria-labelledby="about-heading">
      <div className="cs-about__inner">
        <div className="cs-about__intro" data-rise>
          <SectionHeading id="about-heading" lines={headingLines} />
          <div className="cs-about__copy">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {nearby ? <p>{nearby}</p> : null}
            <button type="button" className="cs-btn cs-btn--secondary" onClick={() => onBook({ mode: 'visit' })}>
              {aboutContent.visitLabel}
            </button>
          </div>
        </div>

        <div className="cs-about__photos" data-rise>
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
        </div>
        <p className="cs-about__photo-note">{aboutContent.photoNote}</p>

        <dl className="cs-about__facts" data-rise>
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
