import { heroContent } from '../../content/site'

type HeroContentProps = {
  className?: string
}

export function HeroContent({ className = '' }: HeroContentProps) {
  return (
    <div className={`cs-hero-copy ${className}`.trim()}>
      <p className="cs-eyebrow cs-hero-copy__eyebrow cs-hero-copy__eyebrow--desktop cs-reveal cs-reveal-1">
        {heroContent.eyebrow}
      </p>
      <p className="cs-eyebrow cs-hero-copy__eyebrow cs-hero-copy__eyebrow--mobile cs-reveal cs-reveal-1">
        {heroContent.eyebrowMobile}
      </p>

      <h1 className="cs-display cs-hero-copy__heading">
        <span className="cs-reveal cs-reveal-2">{heroContent.headingLine1}</span>
        <span className="cs-text-accent cs-italic cs-reveal cs-reveal-3">
          {heroContent.headingLine2}
        </span>
      </h1>

      <p className="cs-body cs-hero-copy__body cs-reveal cs-reveal-4">{heroContent.description}</p>

      <div className="cs-hero-copy__actions cs-reveal cs-reveal-5">
        <a className="cs-btn cs-btn--primary cs-hero-copy__primary" href={heroContent.primaryCta.href}>
          {heroContent.primaryCta.label}
          <span className="cs-btn__arrow" aria-hidden="true">
            ↗
          </span>
        </a>
        <a className="cs-btn cs-btn--secondary cs-hero-copy__secondary" href={heroContent.secondaryCta.href}>
          {heroContent.secondaryCta.label}
        </a>
        <a className="cs-text-link cs-hero-copy__secondary-link" href={heroContent.secondaryCta.href}>
          {heroContent.secondaryCta.label}
        </a>
      </div>

      <p className="cs-hero-copy__location cs-reveal cs-reveal-6">{heroContent.location}</p>
    </div>
  )
}
