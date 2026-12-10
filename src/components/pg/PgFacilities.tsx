import { facilityCatalog, type Pg } from '../../data/pgs'
import { Icon } from '../Icon'
import { MaskedLine } from '../MaskedLine'

export function PgFacilities({ pg }: { pg: Pg }) {
  return (
    <section id="facilities" className="cs-section" aria-labelledby="facilities-title">
      <div className="cs-container">
        <header className="cs-section-head" data-anim="heading">
          <p className="cs-eyebrow">Facilities</p>
          <h2 id="facilities-title" className="cs-heading">
            <MaskedLine>Everything you need,</MaskedLine>
            <MaskedLine>already here</MaskedLine>
          </h2>
        </header>

        <ul className="cs-facilities" data-anim="stagger">
          {pg.facilities.map((id) => {
            const facility = facilityCatalog[id]
            return (
              <li key={id} className="cs-facility">
                <span className="cs-facility__icon">
                  <Icon name={id} />
                </span>
                <span>
                  <span className="cs-facility__name">{facility.name}</span>
                  <span className="cs-facility__detail">{facility.detail}</span>
                </span>
              </li>
            )
          })}
        </ul>

        <div className="cs-info-grid" data-anim="stagger">
          <div className="cs-panel">
            <h3 className="cs-panel__title">
              <Icon name="clock" /> Food timings
            </h3>
            <table className="cs-table">
              <thead className="cs-visually-hidden">
                <tr>
                  <th scope="col">Meal</th>
                  <th scope="col">Days</th>
                  <th scope="col">Time</th>
                </tr>
              </thead>
              <tbody>
                {pg.meals.map((meal) => (
                  <tr key={meal.meal}>
                    <th scope="row">{meal.meal}</th>
                    <td>{meal.days}</td>
                    <td className="cs-table__time">{meal.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <ul className="cs-notes">
              {pg.mealNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>

          <div className="cs-panel">
            <h3 className="cs-panel__title">
              <Icon name="check" /> Good to know
            </h3>
            <ul className="cs-checklist">
              {pg.goodToKnow.map((item) => (
                <li key={item}>
                  <Icon name="check" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
