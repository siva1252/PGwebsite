import { useLayoutEffect, type RefObject } from 'react'
import { gsap, ScrollTrigger } from './gsap'
import { riseEach } from './riseEach'

/** Keep in sync with the swipe media query in Facilities.css. */
const PINNED =
  '(min-width: 901px) and (min-height: 640px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
/** Phones, tablets, short screens and reduced motion: the photos are swiped by hand instead. */
const SWIPE =
  '(max-width: 900px), (max-height: 639px), (hover: none), (pointer: coarse), (prefers-reduced-motion: reduce)'

/** Photos fully in view at once while pinned; Facilities.css sizes the cards to match. */
const VISIBLE = 2

/**
 * Holds the stage still while page scrolling moves the facility photos sideways,
 * one photo at a time, so a photo never comes to rest half cut off.
 */
export function useFacilitiesScroll(scope: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const stage = scope.current
    const track = stage?.querySelector<HTMLElement>('[data-fac="track"]')
    const fill = stage?.querySelector<HTMLElement>('[data-fac="fill"]')
    const count = stage?.querySelector<HTMLElement>('[data-fac="count"]')
    if (!stage || !track || !fill || !count) return

    const cards = Array.from(track.children) as HTMLElement[]
    const total = cards.length
    if (!total) return

    /** `seen` is the number of the last photo in view. Written directly, so scrolling never re-renders React. */
    const show = (seen: number) => {
      const reached = Math.min(total, seen)
      fill.style.transform = `scaleX(${reached / total})`
      count.textContent = `${Math.round(reached)} of ${total}`
      // Swiping: the photo being looked at settles into place (Facilities.css).
      cards.forEach((card, index) => card.classList.toggle('is-current', index === Math.round(reached) - 1))
    }

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add(PINNED, () => {
        stage.classList.add('is-pinned')
        const steps = Math.max(0, total - VISIBLE)
        const offset = (step: number) => cards[0].offsetLeft - cards[step].offsetLeft
        let current = 0
        show(VISIBLE)

        if (steps) {
          ScrollTrigger.create({
            trigger: stage,
            start: 'top top',
            end: () => `+=${-offset(steps)}`,
            pin: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              const step = Math.round(self.progress * steps)
              if (step === current) return
              current = step
              show(current + VISIBLE)
              // Starts from wherever the track is now, so changing direction mid-move is smooth.
              gsap.to(track, { x: offset(current), duration: 0.4, ease: 'power3.out', overwrite: true })
            },
            onRefresh: (self) => {
              current = Math.round(self.progress * steps)
              show(current + VISIBLE)
              gsap.set(track, { x: offset(current), overwrite: true })
            },
          })
        }

        return () => {
          stage.classList.remove('is-pinned')
          gsap.killTweensOf(track)
          gsap.set(track, { clearProps: 'transform' })
        }
      })

      // Both modes: the photos wipe open in turn, and the text rises line by line as it is reached.
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const entrance = gsap
          .timeline({ scrollTrigger: { trigger: track, start: 'top 75%', once: true } })
          .fromTo(
            track.querySelectorAll('.cs-fac-card__frame'),
            { clipPath: 'inset(100% 0% 0% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: 'power3.inOut', stagger: 0.06, clearProps: 'clipPath' },
          )
        riseEach(
          Array.from(
            stage.querySelectorAll(
              '.cs-facilities__heading, .cs-facilities__progress, .cs-meals caption, .cs-meals tbody tr, .cs-facilities__notes li',
            ),
          ),
        )

        // Touch screens: one small nudge shows that the photos can be swiped.
        if (window.matchMedia('(pointer: coarse)').matches && total > 1) {
          entrance.to(cards, { x: -32, duration: 0.3, ease: 'power2.out', yoyo: true, repeat: 1, clearProps: 'transform' })
          const stop = () => {
            entrance.progress(1)
          }
          track.addEventListener('touchstart', stop, { passive: true, once: true })
          return () => track.removeEventListener('touchstart', stop)
        }
      })

      mm.add(SWIPE, () => {
        const onScroll = () => show(1 + (total - 1) * (track.scrollLeft / Math.max(1, track.scrollWidth - track.clientWidth)))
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
