import { mealPlan, WEEKDAYS, type Weekday } from '../../data/facilities'
import './Facility.css'

type MealTimetableProps = {
  className?: string
}

const nonVegDays: readonly Weekday[] = mealPlan.nonVegDays

const listDays = (days: readonly string[]) =>
  days.length > 1 ? `${days.slice(0, -1).join(', ')} and ${days[days.length - 1]}` : days[0]

export function MealTimetable({ className = '' }: MealTimetableProps) {
  return (
    <div className={`cs-meals ${className}`.trim()}>
      <table className="cs-meals__table">
        <caption className="cs-meals__caption">Meal timings</caption>
        <thead>
          <tr>
            <th scope="col">Meal</th>
            <th scope="col">Served</th>
            <th scope="col">Time</th>
          </tr>
        </thead>
        <tbody>
          {mealPlan.timings.map((timing) => (
            <tr key={timing.meal}>
              <th scope="row" className="cs-meals__meal">
                {timing.meal}
              </th>
              <td className="cs-meals__days">{timing.days}</td>
              <td className="cs-meals__time">{timing.time}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="cs-meals__week">
        <p className="cs-meals__caption">Non-vegetarian days</p>
        <ol className="cs-meals__week-list">
          {WEEKDAYS.map((day) => {
            const nonVeg = nonVegDays.includes(day)
            return (
              <li key={day} className={`cs-meals__day${nonVeg ? ' is-highlight' : ''}`}>
                <abbr title={day}>{day.slice(0, 3)}</abbr>
                {nonVeg ? <span className="cs-visually-hidden"> — non-vegetarian served</span> : null}
              </li>
            )
          })}
        </ol>
        <p className="cs-meals__week-note">
          Non-vegetarian food is served on {listDays(nonVegDays)}.
        </p>
      </div>
    </div>
  )
}
