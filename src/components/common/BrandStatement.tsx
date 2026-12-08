type BrandStatementProps = {
  children: string
  className?: string
}

export function BrandStatement({ children, className = '' }: BrandStatementProps) {
  return (
    <blockquote className={`cs-brand-statement ${className}`.trim()}>
      <p className="cs-brand-statement__text cs-reveal cs-reveal-1">{children}</p>
    </blockquote>
  )
}
