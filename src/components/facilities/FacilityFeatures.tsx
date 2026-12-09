import type { FacilityFeatureGroup } from '../../data/facilities'
import './Facility.css'

type FacilityFeaturesProps = {
  groups: readonly FacilityFeatureGroup[]
  notes?: readonly string[]
  className?: string
}

export function FacilityFeatures({ groups, notes, className = '' }: FacilityFeaturesProps) {
  if (groups.length === 0 && !notes?.length) return null

  return (
    <div className={`cs-fac-features ${className}`.trim()}>
      {groups.map((group) => (
        <section key={group.heading} className="cs-fac-features__group">
          <h3 className="cs-fac-features__heading">{group.heading}</h3>
          <ul className="cs-fac-features__list">
            {group.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {group.note ? <p className="cs-fac-features__note">{group.note}</p> : null}
        </section>
      ))}
      {notes?.map((note) => (
        <p key={note} className="cs-fac-features__aside">
          {note}
        </p>
      ))}
    </div>
  )
}
