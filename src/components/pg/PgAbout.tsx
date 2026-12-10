import type { Pg } from '../../data/pgs'
import { MaskedLine } from '../MaskedLine'

export function PgAbout({ pg }: { pg: Pg }) {
  return (
    <section id="about" className="cs-section" aria-labelledby="about-title">
      <div className="cs-container cs-about">
        <div className="cs-about__frame" data-anim="reveal">
          <img
            className="cs-about__photo"
            src={pg.about.photo.src}
            alt={pg.about.photo.alt}
            loading="lazy"
            style={{ objectPosition: pg.about.photo.position }}
          />
        </div>
        <div className="cs-about__text" data-anim="heading">
          <p className="cs-eyebrow">About {pg.name}</p>
          <h2 id="about-title" className="cs-heading">
            <MaskedLine>{pg.about.heading}</MaskedLine>
          </h2>
          {pg.about.paragraphs.map((paragraph) => (
            <p key={paragraph} className="cs-body">
              {paragraph}
            </p>
          ))}
          <dl className="cs-facts" data-anim="stagger">
            {pg.facts.map((fact) => (
              <div key={fact.label} className="cs-facts__item">
                <dt className="cs-facts__label">{fact.label}</dt>
                <dd className="cs-facts__value">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
