import { useLayoutEffect, type RefObject } from 'react'
import { gsap, ScrollTrigger } from './gsap'

/** Keep in sync with the swipe media query in Facilities.css. */
const PINNED = '(min-width: 901px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)'
/** Phones, short screens and reduced motion: the photos are swiped by hand instead. */
const SWIPE = '(max-width: 900px), (max-height: 639px), (prefers-reduced-motion: reduce)'

/** Holds the stage still while page scrolling slides the facility photos sideways. */
export function useFacilitiesScroll(scope: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const stage = scope.current
    const track = stage?.querySelector<HTMLElement>('[data-fac="track"]')
    const fill = stage?.querySelector<HTMLElement>('[data-fac="fill"]')
    const count = stage?.querySelector<HTMLElement>('[data-fac="count"]')
    if (!stage || !track || !fill || !count) return

    const cards = Array.from(track.children) as HTMLElement[]
    const total = cards.length
    const last = cards[total - 1]
    if (!last) return

    /** `progress` runs 0 → 1 across the photos. Written directly, so scrolling never re-renders React. */
    const show = (progress: number) => {
      const position = gsap.utils.clamp(0, 1, progress) * (total - 1)
      fill.style.transform = `scaleX(${(position + 1) / total})`
      count.textContent = `${Math.round(position) + 1} of ${total}`
    }

    /** Travel until the last photo's right edge reaches the edge of the gallery. */
    const distance = () => Math.max(0, last.offsetLeft + last.offsetWidth - track.clientWidth)

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add(PINNED, () => {
        stage.classList.add('is-pinned')
        gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: stage,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => show(self.progress),
            onRefresh: (self) => show(self.progress),
          },
        })

        gsap
          .timeline({ scrollTrigger: { trigger: stage, start: 'top 70%', once: true } })
          .fromTo(
            track.querySelectorAll('.cs-fac-card__frame'),
            { clipPath: 'inset(100% 0% 0% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power3.inOut', stagger: 0.1 },
          )
          .from(
            stage.querySelectorAll('[data-fac="side"]'),
            { autoAlpha: 0, y: 16, duration: 0.7, ease: 'power3.out', stagger: 0.1 },
            0.2,
          )

        return () => {
          stage.classList.remove('is-pinned')
          show(0)
        }
      })

      mm.add(SWIPE, () => {
        const onScroll = () => show(track.scrollLeft / Math.max(1, track.scrollWidth - track.clientWidth))
        track.addEventListener('scroll', onScroll, { passive: true })
        onScroll()
        return () => track.removeEventListener('scroll', onScroll)
      })
    }, stage)

    // Late fonts change the height of everything above, and so where the pin starts.
    let cancelled = false
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh()
    })

    return () => {
      cancelled = true
      ctx.revert()
    }
  }, [scope])
}
