import type { ReactNode } from 'react'
import { residencesContent } from '../../../content/site'
import { SectionHeading } from '../../common/SectionHeading'
import { SectionLabel } from '../../common/SectionLabel'

export function ResidencesIntro() {
  return (
    <header className="cs-residences__intro">
      <div data-res="eyebrow">
        <SectionLabel>{residencesContent.eyebrow}</SectionLabel>
      </div>
      <SectionHeading id="residences-heading" lines={residencesContent.headingLines} />
      <p className="cs-body cs-residences__text" data-res="copy">
        {residencesContent.description}
      </p>
    </header>
  )
}

export function ResidencesMeta({ children }: { children: ReactNode }) {
  return (
    <div className="cs-residences__meta" data-res="meta">
      <p className="cs-label cs-residences__hint">
        <span className="cs-residences__hint--scroll">
          {residencesContent.scrollHint}
          <span className="cs-residences__hint-arrow" aria-hidden="true">
            ↓
          </span>
        </span>
        <span className="cs-residences__hint--swipe">
          {residencesContent.swipeHint}
          <span className="cs-residences__hint-arrow" aria-hidden="true">
            →
          </span>
        </span>
      </p>
      {children}
      <p className="cs-residences__note">{residencesContent.photoNote}</p>
    </div>
  )
}
