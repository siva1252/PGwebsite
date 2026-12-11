import { useId } from 'react'
import { facilitiesContent } from '../../../content/site'
import type { FacilityCard as Facility } from '../../../data/facilities'

type FacilityCardProps = {
  facility: Facility
  index: number
  onOpen: (id: string, trigger: HTMLButtonElement) => void
}

const pad = (value: number) => String(value).padStart(2, '0')

export function FacilityCard({ facility, index, onOpen }: FacilityCardProps) {
  const descriptionId = useId()
  const [main, secondary] = facility.images

  return (
    <li className="cs-fac-card" data-fac="card">
      <button
        type="button"
        className="cs-fac-card__button"
        aria-haspopup="dialog"
        aria-label={`${facility.name} — ${facilitiesContent.exploreLabel.toLowerCase()} details`}
        aria-describedby={descriptionId}
        onClick={(event) => onOpen(facility.id, event.currentTarget)}
      >
        <span className="cs-fac-card__media">
          <span className="cs-fac-card__frame">
            <img
              className="cs-fac-card__image cs-media-cover"
              src={main.src}
              alt=""
              width={main.width}
              height={main.height}
              loading={index < 2 ? 'eager' : 'lazy'}
              decoding="async"
              style={main.position ? { objectPosition: main.position } : undefined}
            />
          </span>
          {secondary ? (
            <span className="cs-fac-card__inset">
              <img
                className="cs-media-cover"
                src={secondary.src}
                alt=""
                width={secondary.width}
                height={secondary.height}
                loading="lazy"
                decoding="async"
                style={secondary.position ? { objectPosition: secondary.position } : undefined}
              />
            </span>
          ) : null}
        </span>

        <span className="cs-fac-card__info">
          <span className="cs-fac-card__index" aria-hidden="true">
            {pad(index + 1)}
          </span>
          <span className="cs-fac-card__body">
            <span className="cs-fac-card__title">{facility.name}</span>
            <span className="cs-fac-card__text" id={descriptionId}>
              {facility.shortDescription}
            </span>
          </span>
          <span className="cs-fac-card__action" aria-hidden="true">
            {facilitiesContent.exploreLabel}
            <span className="cs-fac-card__plus">+</span>
          </span>
        </span>
      </button>
    </li>
  )
}
