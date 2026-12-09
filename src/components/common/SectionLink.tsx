import type { AnchorHTMLAttributes } from 'react'
import { Link } from 'react-router'

type SectionLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  /** Homepage anchor such as "#about". */
  href: string
  /** "/" outside the homepage: navigates in-app, then the homepage scrolls to the anchor. */
  prefix?: string
}

export function SectionLink({ href, prefix = '', ...rest }: SectionLinkProps) {
  if (!prefix) return <a href={href} {...rest} />
  return <Link to={`${prefix}${href}`} {...rest} />
}
