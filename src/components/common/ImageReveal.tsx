import { useState } from 'react'

type ImageRevealProps = {
  src?: string
  alt: string
  aspect?: 'portrait' | 'landscape'
  objectPosition?: string
  note?: string
  className?: string
}

export function ImageReveal({
  src = '',
  alt,
  aspect = 'portrait',
  objectPosition = 'center',
  note,
  className = '',
}: ImageRevealProps) {
  const [failed, setFailed] = useState(false)
  const showImage = Boolean(src) && !failed

  return (
    <figure
      className={`cs-image-reveal cs-image-reveal--${aspect} ${className}`.trim()}
    >
      <div className="cs-image-reveal__frame">
        {showImage ? (
          <img
            className="cs-image-reveal__image cs-media-cover"
            src={src}
            alt={alt}
            width={1200}
            height={1500}
            loading="lazy"
            decoding="async"
            style={{ objectPosition }}
            onError={() => setFailed(true)}
          />
        ) : (
          <div className="cs-image-reveal__placeholder" role="img" aria-label={alt} />
        )}
      </div>
      {note ? <figcaption className="cs-image-reveal__note">{note}</figcaption> : null}
    </figure>
  )
}
