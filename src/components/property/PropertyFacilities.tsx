import { facilitiesContent, propertyPageContent } from '../../content/site'
import { resolveFacilities } from '../../data/facilities'
import type { Property } from '../../data/properties'
import { PropertyFacilitySection } from './PropertyFacilitySection'
import type { OpenLightbox } from './PropertyPhoto'
import { PropertySectionHeader } from './PropertySectionHeader'

type PropertyFacilitiesProps = {
  property: Property
  onOpenImage: OpenLightbox
}

/** The shared facilities from `facilities.ts`, with this residence's verified overrides applied. */
export function PropertyFacilities({ property, onOpenImage }: PropertyFacilitiesProps) {
  const facilities = resolveFacilities(property)
  if (facilities.length === 0) return null
  const temporary = facilities.some((facility) => facility.images.some((image) => image.temporary))

  return (
    <section
      id="facilities"
      className="cs-pdp-section cs-pdp-section--white"
      aria-labelledby="facilities-heading"
    >
      <div className="cs-pdp__container">
        <PropertySectionHeader
          id="facilities-heading"
          label={propertyPageContent.facilities.eyebrow}
          title={propertyPageContent.facilities.heading}
        >
          <p className="cs-body">{facilitiesContent.description}</p>
        </PropertySectionHeader>

        <div className="cs-pdp-facs">
          {facilities.map((facility, index) => (
            <PropertyFacilitySection
              key={facility.id}
              facility={facility}
              reverse={index % 2 === 1}
              onOpenImage={onOpenImage}
            />
          ))}
        </div>

        {temporary ? (
          <p className="cs-residences__note cs-pdp-facs__note">
            {propertyPageContent.facilityPhotoNote}
          </p>
        ) : null}
      </div>
    </section>
  )
}
