import { useState } from 'react'
import type { PropertyImage } from '../../../data/properties'

type ResidenceCollageProps = {
  main: PropertyImage
  secondary: PropertyImage
  eager?: boolean
}

function CollageImage({
  image,
  className,
  eager,
}: {
  image: PropertyImage
  className: string
  eager: boolean
}) {
  const [failed, setFailed] = useState(!image.src)

  return (
    <div className={`cs-collage__frame ${className}`}>
      {failed ? null : (
        <img
          className="cs-collage__image cs-media-cover"
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          style={image.objectPosition ? { objectPosition: image.objectPosition } : undefined}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}

export function ResidenceCollage({ main, secondary, eager = false }: ResidenceCollageProps) {
  return (
    <div className="cs-collage">
      <CollageImage image={main} className="cs-collage__main" eager={eager} />
      <CollageImage image={secondary} className="cs-collage__secondary" eager={eager} />
    </div>
  )
}
