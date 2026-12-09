import { propertyPageContent } from '../../content/site'
import type { Property } from '../../data/properties'
import { PropertyPhoto, type OpenLightbox } from './PropertyPhoto'
import { PropertySectionHeader } from './PropertySectionHeader'

type PropertyGalleryProps = {
  property: Property
  onOpenImage: OpenLightbox
}

/** Further photographs of this residence; hidden until there are any. */
export function PropertyGallery({ property, onOpenImage }: PropertyGalleryProps) {
  const images = property.galleryImages
  if (images.length === 0) return null
  const temporary = images.some((image) => image.temporary)

  return (
    <section className="cs-pdp-section" aria-labelledby="gallery-heading">
      <div className="cs-pdp__container">
        <PropertySectionHeader
          id="gallery-heading"
          label={propertyPageContent.gallery.eyebrow}
          title={propertyPageContent.gallery.heading}
        />
        <div className="cs-pdp-gallery" data-count={images.length}>
          {images.map((image, index) => (
            <div key={image.src} className="cs-pdp-gallery__item" data-pdp="media">
              <PropertyPhoto
                images={images}
                index={index}
                label={property.name}
                onOpen={onOpenImage}
              />
            </div>
          ))}
        </div>
        {temporary ? (
          <p className="cs-residences__note cs-pdp-gallery__note">{propertyPageContent.photoNote}</p>
        ) : null}
      </div>
    </section>
  )
}
