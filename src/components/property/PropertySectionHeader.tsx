import type { ReactNode } from 'react'
import { SectionLabel } from '../common/SectionLabel'

type PropertySectionHeaderProps = {
  label: string
  title: string
  id: string
  children?: ReactNode
}

/** Label and title on the left, supporting copy on the right. */
export function PropertySectionHeader({ label, title, id, children }: PropertySectionHeaderProps) {
  return (
    <header className="cs-pdp-head" data-pdp="reveal">
      <div className="cs-pdp-head__title-wrap">
        <SectionLabel>{label}</SectionLabel>
        <h2 id={id} className="cs-pdp-head__title">
          {title}
        </h2>
      </div>
      {children ? <div className="cs-pdp-head__aside">{children}</div> : null}
    </header>
  )
}
