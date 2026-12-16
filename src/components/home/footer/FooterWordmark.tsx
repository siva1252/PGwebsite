import { useLayoutEffect, useRef } from 'react'

/** The PG's name in capitals, sized so it always spans the full width of the footer. */
export function FooterWordmark({ name }: { name: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const text = name.replace(/\s*PG$/i, '').toUpperCase()

  useLayoutEffect(() => {
    const mark = ref.current
    if (!mark) return

    const fit = () => {
      const first = mark.firstElementChild as HTMLElement | null
      const last = mark.lastElementChild as HTMLElement | null
      if (!first || !last) return
      const size = parseFloat(getComputedStyle(mark).fontSize)
      // Offsets ignore the letters' entrance transforms.
      const width = last.offsetLeft + last.offsetWidth - first.offsetLeft
      const next = (size * mark.clientWidth) / width
      // The threshold stops rounding from re-triggering the observer.
      if (width && Math.abs(next - size) > 0.5) mark.style.fontSize = `${next}px`
    }

    // On the next frame: resizing the text inside the callback makes Safari report a loop.
    let frame = 0
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(fit)
    })
    observer.observe(mark)
    let cancelled = false
    document.fonts?.ready.then(() => {
      if (!cancelled) fit()
    })
    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [text])

  return (
    <p ref={ref} className="cs-footer__wordmark" data-rise="letters" aria-hidden="true">
      {Array.from(text, (letter, index) => (
        <span key={index}>{letter === ' ' ? '\u00a0' : letter}</span>
      ))}
    </p>
  )
}
