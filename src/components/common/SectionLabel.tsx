type SectionLabelProps = {
  children: string
  className?: string
}

export function SectionLabel({ children, className = '' }: SectionLabelProps) {
  return <p className={`cs-label cs-section-label ${className}`.trim()}>{children}</p>
}
