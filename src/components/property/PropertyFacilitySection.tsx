import type { Facility } from '../../data/facilities'
import { FacilityFeatures } from '../facilities/FacilityFeatures'
import { MealTimetable } from '../facilities/MealTimetable'
import { PropertyPhoto, type OpenLightbox } from './PropertyPhoto'

type PropertyFacilitySectionProps = {
  facility: Facility
  /** Text leads on the left; otherwise the photographs do. */
  reverse: boolean
  onOpenImage: OpenLightbox
}

const MAX_THUMBNAILS = 3

export function PropertyFacilitySection({ facility, reverse, onOpenImage }: PropertyFacilitySectionProps) {
  const { images } = facility
  const headingId = `facility-${facility.id}`
  const thumbnails = images.slice(1, 1 + MAX_THUMBNAILS)

  return (
    <article
      className={`cs-pdp-fac${reverse ? ' is-reverse' : ''}`}
      aria-labelledby={headingId}
    >
      {images.length > 0 ? (
        <div className="cs-pdp-fac__media" data-pdp="media">
          <PropertyPhoto
            className="cs-pdp-fac__lead"
            images={images}
            index={0}
            label={facility.name}
            onOpen={onOpenImage}
          />
          {thumbnails.length > 0 ? (
            <div className="cs-pdp-fac__thumbs" data-count={thumbnails.length}>
              {thumbnails.map((image, offset) => (
                <PropertyPhoto
                  key={image.src}
                  className="cs-pdp-fac__thumb"
                  images={images}
                  index={offset + 1}
                  label={facility.name}
                  onOpen={onOpenImage}
                />
              ))}
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="cs-pdp-fac__copy" data-pdp="reveal">
        {facility.title !== facility.name ? (
          <p className="cs-label cs-pdp-fac__name">{facility.name}</p>
        ) : null}
        <h3 id={headingId} className="cs-pdp-fac__title">
          {facility.title}
        </h3>
        <p className="cs-body cs-pdp-fac__text">{facility.fullDescription}</p>
        {facility.timings ? <MealTimetable className="cs-pdp-fac__meals" /> : null}
        <FacilityFeatures
          className="cs-pdp-fac__features"
          groups={facility.features}
          notes={facility.notes}
        />
      </div>
    </article>
  )
}
