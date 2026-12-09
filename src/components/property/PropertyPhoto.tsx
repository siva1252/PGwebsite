import type { PropertyImage } from '../../data/properties'

export type OpenLightbox = (
  images: readonly PropertyImage[],
  index: number,
  label: string,
  trigger: HTMLElement,
) => void

type PropertyPhotoProps = {
  images: readonly PropertyImage[]
  index: number
  /** Names the set in the lightbox and in the button label. */
  label: string
  onOpen: OpenLightbox
  className?: string
  /** Above-the-fold lead photograph: load eagerly at high priority. */
  priority?: boolean
}

/** A photograph that opens the shared lightbox at its position in the set. */
export function PropertyPhoto({
  images,
  index,
  label,
  onOpen,
  className = '',
  priority = false,
}: PropertyPhotoProps) {
  const image = images[index]

  return (
    <button
      type="button"
      className={`cs-pdp-photo ${className}`.trim()}
      onClick={(event) => onOpen(images, index, label, event.currentTarget)}
      aria-haspopup="dialog"
      aria-label={`${label}: view photograph ${index + 1} of ${images.length}`}
    >
      <img
        className="cs-media-cover"
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        style={image.objectPosition ? { objectPosition: image.objectPosition } : undefined}
      />
    </button>
  )
}
