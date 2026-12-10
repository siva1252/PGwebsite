import type { ReactNode } from 'react'

/** One line of a heading that rises out of a clipping mask (see usePageAnimation). */
export function MaskedLine({ children }: { children: ReactNode }) {
  return (
    <span className="cs-line-mask">
      <span className="cs-line-mask__text" data-anim-line>
        {children}
      </span>
    </span>
  )
}
