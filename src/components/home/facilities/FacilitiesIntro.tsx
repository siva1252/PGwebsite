import type { ReactNode } from 'react'
import { facilitiesContent } from '../../../content/site'
import type { Pg } from '../../../data/pgs'
import { SectionHeading } from '../../common/SectionHeading'
import { SectionLabel } from '../../common/SectionLabel'

export function FacilitiesIntro({ pg }: { pg: Pg }) {
  return (
    <header className="cs-facilities__intro">
      <div data-fac="eyebrow">
        <SectionLabel>{facilitiesContent.eyebrow}</SectionLabel>
      </div>
      <SectionHeading id="facilities-heading" lines={facilitiesContent.headingLines} />
      <p className="cs-body cs-facilities__text" data-fac="copy">
        {facilitiesContent.description(pg)}
      </p>
    </header>
  )
}

export function FacilitiesMeta({ children }: { children: ReactNode }) {
  return (
    <div className="cs-facilities__meta" data-fac="meta">
      <p className="cs-label cs-facilities__hint" aria-hidden="true">
        <span className="cs-facilities__hint--scroll">{facilitiesContent.scrollHint}</span>
        <span className="cs-facilities__hint--swipe">{facilitiesContent.swipeHint}</span>
        <span className="cs-residences__hint-arrow">→</span>
      </p>
      {children}
      <p className="cs-residences__note">{facilitiesContent.photoNote}</p>
    </div>
  )
}
