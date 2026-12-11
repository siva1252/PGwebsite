import { useLayoutEffect, type RefObject } from 'react'
import { isPageScrollLocked } from '../utils/scrollLock'
import { gsap, ScrollTrigger } from './gsap'

const EASE = 'power3.out'
/** Must stay in sync with the facilities swipe media query in Facilities.css. */
const PINNED = '(min-width: 901px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)'
/** Phones, short screens and reduced motion: native horizontal swipe, no pin. */
const SWIPE = '(max-width: 900px), (max-height: 599px), (prefers-reduced-motion: reduce)'
const MOBILE_MOTION = [
  '(max-width: 900px) and (prefers-reduced-motion: no-preference)',
  '(max-height: 599px) and (prefers-reduced-motion: no-preference)',
].join(', ')

const pad = (value: number) => String(value).padStart(2, '0')
export function useFacilitiesAnimation(scope: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const root = scope.current
    if (!root) return

    const q = gsap.utils.selector(root)
    const track = q('[data-fac="track"]')[0] as HTMLElement | undefined
    const cards = q('[data-fac="card"]') as HTMLElement[]
    const current = q('[data-progress="current"]')[0] as HTMLElement | undefined
    const fill = q('[data-progress="fill"]')[0] as HTMLElement | undefined
    const label = q('[data-progress="label"]')[0] as HTMLElement | undefined
    if (!track || cards.length === 0) return

    const total = cards.length
    let active = -1

    /** `position` runs 0 → total - 1 across the gallery. */
    const setPosition = (position: number) => {
      const clamped = gsap.utils.clamp(0, total - 1, position)
      if (fill) fill.style.transform = `scaleX(${(clamped + 1) / total})`

      const next = Math.round(clamped)
      if (next === active) return
      active = next
      if (current) current.textContent = pad(next + 1)
      if (label) label.textContent = `Showing facility ${next + 1} of ${total}`
      cards.forEach((card, index) => card.classList.toggle('is-active', index === next))
    }

    setPosition(0)

    /** Travel until the last card's right edge meets the track's end padding. */
    const distance = () => {
      const last = cards[total - 1]
      const endPadding = parseFloat(getComputedStyle(track).paddingRight) || 0
      return Math.max(0, last.offsetLeft + last.offsetWidth + endPadding - track.clientWidth)
    }

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add(PINNED, () => {
        root.classList.add('is-pinned')
        const travel = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => setPosition(self.progress * (total - 1)),
            onRefresh: (self) => setPosition(self.progress * (total - 1)),
          },
        })

        // Keyboard users: scroll to where a focused card is in view. Skipped while
        // the overlay returns focus, so closing it never moves the page.
        const onFocusIn = (event: FocusEvent) => {
          if (isPageScrollLocked()) return
          const card = (event.target as HTMLElement).closest<HTMLElement>('[data-fac="card"]')
          const index = card ? cards.indexOf(card) : -1
          const trigger = travel.scrollTrigger
          if (index < 0 || !trigger) return
          const top = trigger.start + (trigger.end - trigger.start) * (index / Math.max(1, total - 1))
          window.scrollTo({ top, behavior: 'instant' })
        }
        track.addEventListener('focusin', onFocusIn)

        gsap
          .timeline({ scrollTrigger: { trigger: root, start: 'top 72%', once: true } })
          .from(q('[data-fac="eyebrow"]'), { autoAlpha: 0, y: 12, duration: 0.6, ease: EASE })
          .from(
            q('[data-reveal="line"]'),
            { yPercent: 105, duration: 0.85, ease: EASE, stagger: 0.12 },
            '-=0.35',
          )
          .from(
            q('[data-fac="copy"], [data-fac="meta"]'),
            { autoAlpha: 0, y: 16, duration: 0.7, ease: EASE, stagger: 0.1 },
            '-=0.5',
          )
          .fromTo(
            q('.cs-fac-card__frame'),
            { clipPath: 'inset(100% 0% 0% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.05, ease: 'power3.inOut', stagger: 0.12 },
            0.15,
          )
          .from(
            q('.cs-fac-card__inset, .cs-fac-card__info'),
            { autoAlpha: 0, y: 14, duration: 0.7, ease: EASE, stagger: 0.05 },
            0.7,
          )

        return () => {
          track.removeEventListener('focusin', onFocusIn)
          root.classList.remove('is-pinned')
          setPosition(0)
        }
      })

      mm.add(SWIPE, () => {
        let frame = 0

        const measure = () => {
          frame = 0
          const max = track.scrollWidth - track.clientWidth
          const step = total > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : 1
          setPosition(track.scrollLeft >= max - 2 ? total - 1 : track.scrollLeft / step)
        }

        const onScroll = () => {
          if (!frame) frame = requestAnimationFrame(measure)
        }

        track.addEventListener('scroll', onScroll, { passive: true })
        measure()

        return () => {
          track.removeEventListener('scroll', onScroll)
          cancelAnimationFrame(frame)
        }
      })

      mm.add(MOBILE_MOTION, () => {
        const groups = [
          q('.cs-facilities__intro')[0],
          q('[data-fac="viewport"]')[0],
          q('[data-fac="meta"]')[0],
        ]
        groups.forEach((group) => {
          if (!group) return
          gsap.from(group, {
            autoAlpha: 0,
            y: 14,
            duration: 0.6,
            ease: EASE,
            scrollTrigger: { trigger: group, start: 'top 88%', once: true },
          })
        })
      })
    }, root)

    let cancelled = false
    const refresh = () => {
      if (!cancelled) ScrollTrigger.refresh()
    }
    document.fonts?.ready.then(refresh)
    window.addEventListener('load', refresh, { once: true })

    return () => {
      cancelled = true
      window.removeEventListener('load', refresh)
      ctx.revert()
    }
  }, [scope])
}
