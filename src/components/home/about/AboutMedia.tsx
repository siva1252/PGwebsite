import { aboutMedia } from '../../../content/site'
import { ImageReveal } from '../../common/ImageReveal'

type AboutMediaProps = {
  className?: string
}

export function AboutMedia({ className = '' }: AboutMediaProps) {
  return (
    <ImageReveal
      className={`cs-about-media ${className}`.trim()}
      src={aboutMedia.src}
      alt={aboutMedia.alt}
      aspect="portrait"
      objectPosition={aboutMedia.objectPosition}
      note={aboutMedia.note}
    />
  )
}
