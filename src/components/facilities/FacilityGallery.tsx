import type { Photo } from '../../data/pgs'
import './Facility.css'

type FacilityGalleryProps = {
  images: readonly Photo[]
  note?: string
  className?: string
}

/** First photograph leads; the rest sit beneath it in a two-up grid. */
export function FacilityGallery({ images, note, className = '' }: FacilityGalleryProps) {
  if (images.length === 0) return null

  return (
    <figure className={`cs-fac-gallery ${className}`.trim()} data-count={images.length}>
      {images.map((image, index) => (
        <div key={image.src} className={`cs-fac-gallery__frame${index === 0 ? ' is-lead' : ''}`}>
          <img
            className="cs-media-cover"
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading={index === 0 ? 'eager' : 'lazy'}
            decoding="async"
            style={image.position ? { objectPosition: image.position } : undefined}
          />
        </div>
      ))}
      {note ? <figcaption className="cs-fac-gallery__note">{note}</figcaption> : null}
    </figure>
  )
}
