import { useEffect, useState } from 'react'
import { HeroContent } from './HeroContent'
import { HeroMedia } from './HeroMedia'

export function Hero() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    // Two frames so the hidden state is painted before the entrance transition starts.
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => setReady(true))
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <section
      id="home"
      className={`cs-hero ${ready ? 'is-ready' : ''}`.trim()}
      aria-label="Shree Lakshmi PG introduction"
    >
      <div className="cs-hero__layout">
        <div className="cs-hero__content">
          <HeroContent />
        </div>
        <HeroMedia />
      </div>
    </section>
  )
}
