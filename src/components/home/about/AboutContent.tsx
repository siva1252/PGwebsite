import { aboutContent } from '../../../content/site'
import { SectionLabel } from '../../common/SectionLabel'

type AboutContentProps = {
  className?: string
}

export function AboutContent({ className = '' }: AboutContentProps) {
  return (
    <div className={`cs-about-copy ${className}`.trim()}>
      <SectionLabel className="cs-reveal cs-reveal-1">{aboutContent.storyLabel}</SectionLabel>
      <h3 className="cs-about-copy__subhead cs-reveal cs-reveal-2">{aboutContent.storyHeading}</h3>
      <p className="cs-body cs-about-copy__text cs-reveal cs-reveal-3">{aboutContent.storyPrimary}</p>
      <p className="cs-body cs-about-copy__text cs-reveal cs-reveal-4">{aboutContent.storySecondary}</p>
    </div>
  )
}
