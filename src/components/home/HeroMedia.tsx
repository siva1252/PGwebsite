import { heroMedia } from '../../content/site'

type HeroMediaProps = {
  className?: string
}

export function HeroMedia({ className = '' }: HeroMediaProps) {
  return (
    <figure className={`cs-hero-media ${className}`.trim()}>
      <div className="cs-hero-media__frame">
        <img
          className="cs-hero-media__image cs-media-cover"
          src={heroMedia.src}
          alt={heroMedia.alt}
          width={1600}
          height={1067}
          decoding="async"
          fetchPriority="high"
          style={{ objectPosition: heroMedia.objectPosition }}
          onError={(event) => {
            event.currentTarget.classList.add('is-fallback')
          }}
        />
      </div>
      <figcaption className="cs-hero-media__caption">
        <span className="cs-label cs-text-primary">{heroMedia.caption}</span>
        <span className="cs-hero-media__note">{heroMedia.creditNote}</span>
      </figcaption>
    </figure>
  )
}
