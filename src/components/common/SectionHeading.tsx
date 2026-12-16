type SectionHeadingProps = {
  lines: readonly string[]
  as?: 'h1' | 'h2' | 'h3'
  id?: string
  className?: string
}

export function SectionHeading({
  lines,
  as: Tag = 'h2',
  id,
  className = '',
}: SectionHeadingProps) {
  return (
    <Tag id={id} className={`cs-section-heading ${className}`.trim()}>
      {lines.map((line) => (
        <span key={line} className="cs-line-mask">
          <span className="cs-section-heading__line" data-reveal="line">
            {line}
          </span>
        </span>
      ))}
    </Tag>
  )
}
