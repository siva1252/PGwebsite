import { aboutMedia } from '../../../content/site'
import { ImageReveal } from '../../common/ImageReveal'

type AboutMediaProps = {
  variant: 'main' | 'detail'
  className?: string
}

export function AboutMedia({ variant, className = '' }: AboutMediaProps) {
  const image = aboutMedia[variant]

  return (
    <div className={`cs-about-media cs-about-media--${variant} ${className}`.trim()} data-about={variant}>
      <ImageReveal
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        aspect="portrait"
        objectPosition={image.objectPosition}
        note={variant === 'main' ? aboutMedia.note : undefined}
      />
    </div>
  )
}
