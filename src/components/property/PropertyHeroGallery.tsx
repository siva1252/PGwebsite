import { Link } from 'react-router'
import { propertyPageContent } from '../../content/site'
import { formatIndex, type Property } from '../../data/properties'
import { PropertyPhoto, type OpenLightbox } from './PropertyPhoto'

type PropertyHeroGalleryProps = {
  property: Property
  index: number
  onOpenImage: OpenLightbox
}

const SLOTS = 4

export function PropertyHeroGallery({ property, index, onOpenImage }: PropertyHeroGalleryProps) {
  const images = property.heroImages.slice(0, SLOTS)
  const missing = Math.max(0, SLOTS - Math.max(images.length, 1))
  const temporary = images.some((image) => image.temporary)
  const { landmark } = property.place

  return (
    <section className="cs-pdp-hero" aria-labelledby="property-title">
      <div className="cs-pdp__container">
        <nav className="cs-pdp-hero__crumbs" aria-label="Breadcrumb" data-pdp="hero">
          <Link className="cs-text-link" to="/#residences">
            <span aria-hidden="true">←</span> {propertyPageContent.backLabel}
          </Link>
          <span className="cs-label">Residence {formatIndex(index)}</span>
        </nav>

        <header className="cs-pdp-hero__head">
          <div className="cs-pdp-hero__identity">
            <h1 id="property-title" className="cs-pdp-hero__title" data-pdp="hero">
              {property.name}
            </h1>
            {property.location ? (
              <p className="cs-pdp-hero__place" data-pdp="hero">
                {property.location}
              </p>
            ) : null}
          </div>
          <div className="cs-pdp-hero__aside" data-pdp="hero">
            {landmark ? <p className="cs-pdp-hero__landmark">{landmark}</p> : null}
            {property.description ? <p className="cs-body">{property.description}</p> : null}
            <a className="cs-btn cs-btn--primary" href="#enquire">
              {propertyPageContent.enquireLabel}
              <span className="cs-btn__arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>
        </header>

        <div className="cs-pdp-hg" data-count={images.length}>
          {images.map((image, slot) => (
            <div
              key={image.src}
              className={`cs-pdp-hg__slot${slot === 0 ? ' is-lead' : ''}`}
              data-pdp="hero-media"
            >
              <PropertyPhoto
                images={images}
                index={slot}
                label={property.name}
                onOpen={onOpenImage}
                priority={slot === 0}
              />
            </div>
          ))}
          {Array.from({ length: missing }, (_, slot) => (
            <div
              key={`placeholder-${slot}`}
              className={`cs-pdp-hg__slot cs-pdp-hg__slot--empty${images.length === 0 && slot === 0 ? ' is-lead' : ''}`}
              data-pdp="hero-media"
              aria-hidden="true"
            >
              <span className="cs-label">{propertyPageContent.photoPlaceholder}</span>
            </div>
          ))}
        </div>
        {temporary ? (
          <p className="cs-residences__note cs-pdp-hero__note">{propertyPageContent.photoNote}</p>
        ) : null}
      </div>
    </section>
  )
}
