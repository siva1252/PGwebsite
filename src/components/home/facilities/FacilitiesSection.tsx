import { useMemo, useRef } from 'react'
import { useFacilitiesScroll } from '../../../animations/useFacilitiesScroll'
import { useRiseIn } from '../../../animations/useRiseIn'
import { facilitiesContent } from '../../../content/site'
import { pgFacilities } from '../../../data/facilities'
import type { Pg } from '../../../data/pgs'
import './Facilities.css'

/**
 * Photos slide sideways as the page scrolls while the heading and meal times stay
 * put; facilities without a photo follow as a list.
 */
export function FacilitiesSection({ pg }: { pg: Pg }) {
  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  useFacilitiesScroll(stageRef)
  useRiseIn(sectionRef)
  const { withPhoto, others } = useMemo(() => pgFacilities(pg), [pg])

  return (
    <section id="facilities" ref={sectionRef} className="cs-facilities" aria-labelledby="facilities-heading">
      <div ref={stageRef} className="cs-facilities__stage">
        <div className="cs-facilities__layout">
          <h2 id="facilities-heading" className="cs-section-heading cs-facilities__heading" data-fac="side">
            {facilitiesContent.heading}
          </h2>

          <div className="cs-facilities__gallery">
            <ul className="cs-facilities__track" data-fac="track">
              {withPhoto.map(({ id, name, detail, photo }) => (
                <li key={id} className="cs-fac-card">
                  <div className="cs-fac-card__frame">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      loading="lazy"
                      style={{ objectPosition: photo.position }}
                    />
                  </div>
                  <h3>{name}</h3>
                  <p>{detail}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="cs-facilities__progress" data-fac="side" aria-hidden="true">
            <span className="cs-facilities__bar">
              <span data-fac="fill" />
            </span>
            <span className="cs-facilities__count" data-fac="count">
              1 of {withPhoto.length}
            </span>
          </div>

          {pg.facilities.includes('meals') ? (
            <div className="cs-facilities__food" data-fac="side">
            <table className="cs-meals">
              <caption>{facilitiesContent.mealsHeading}</caption>
              <thead className="cs-visually-hidden">
                <tr>
                  <th scope="col">Meal</th>
                  <th scope="col">Days</th>
                  <th scope="col">Time</th>
                </tr>
              </thead>
              <tbody>
                {pg.meals.map((timing) => (
                  <tr key={timing.meal}>
                    <th scope="row">{timing.meal}</th>
                    <td>{timing.days}</td>
                    <td>{timing.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <ul className="cs-facilities__notes">
              {pg.mealNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
            </div>
          ) : null}
        </div>
      </div>

      <div className="cs-facilities__more">
        <p className="cs-facilities__photo-note">{facilitiesContent.photoNote}</p>
        <div className="cs-facilities__lists" data-rise="group">
          {others.length ? (
            <div>
              <h3>{facilitiesContent.othersHeading}</h3>
              <dl className="cs-facilities__others">
                {others.map((item) => (
                  <div key={item.id}>
                    <dt>{item.name}</dt>
                    <dd>{item.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}
          {pg.goodToKnow.length ? (
            <div>
              <h3>{facilitiesContent.goodToKnowHeading}</h3>
              <ul className="cs-facilities__notes">
                {pg.goodToKnow.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
