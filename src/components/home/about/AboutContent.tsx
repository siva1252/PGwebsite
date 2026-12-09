import { aboutContent } from '../../../content/site'
import { SectionLabel } from '../../common/SectionLabel'

type AboutContentProps = {
  className?: string
}

export function AboutContent({ className = '' }: AboutContentProps) {
  return (
    <div className={`cs-about-copy ${className}`.trim()}>
      <div data-about="copy">
        <SectionLabel>{aboutContent.storyLabel}</SectionLabel>
      </div>
      <h3 className="cs-about-copy__subhead" data-about="copy">
        {aboutContent.storyHeading}
      </h3>
      <p className="cs-body cs-about-copy__text cs-about-copy__text--lead" data-about="copy">
        {aboutContent.storyPrimary}
      </p>
      <p className="cs-body cs-about-copy__text" data-about="copy">
        {aboutContent.storySecondary}
      </p>
      <p className="cs-about-copy__location" data-about="copy">
        {aboutContent.locationLine}
      </p>
    </div>
  )
}
