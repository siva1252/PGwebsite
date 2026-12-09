import type { MouseEvent } from 'react'
import { Link } from 'react-router'
import { residencesContent } from '../../../content/site'
import { propertyPath, type Property } from '../../../data/properties'
import { rememberHomeScroll } from '../../../routing/homeScroll'
import { ResidenceCollage } from './ResidenceCollage'

type ResidenceCardProps = {
  property: Property
  index: number
  total: number
}

const pad = (value: number) => String(value).padStart(2, '0')

export function ResidenceCard({ property, index, total }: ResidenceCardProps) {
  const isDraft = !property.published
  const location = property.location || residencesContent.draftLocation
  const action = isDraft ? residencesContent.draftLabel : residencesContent.exploreLabel

  return (
    <li className={`cs-res-card ${isDraft ? 'is-draft' : ''}`.trim()} data-res="card">
      <Link
        className="cs-res-card__link"
        to={propertyPath(property)}
        onClick={(event: MouseEvent) => {
          if (!event.defaultPrevented) rememberHomeScroll()
        }}
        aria-label={`${property.name}, ${location}. ${action}. Residence ${index + 1} of ${total}`}
      >
        <ResidenceCollage
          main={property.images.main}
          secondary={property.images.secondary}
          eager={index === 0}
        />

        <p className="cs-res-card__index">
          <span className="cs-res-card__num">{pad(index + 1)}</span>
          <span className="cs-res-card__of">/ {pad(total)}</span>
        </p>

        <div className="cs-res-card__info">
          <div className="cs-res-card__body">
            <h3 className="cs-res-card__name">{property.name}</h3>
            <p className="cs-res-card__location">{location}</p>
            {property.description ? (
              <p className="cs-res-card__description">{property.description}</p>
            ) : null}
          </div>
          <span className="cs-res-card__action">
            {action}
            <span className="cs-res-card__arrow" aria-hidden="true">
              ↗
            </span>
          </span>
        </div>
      </Link>
    </li>
  )
}
