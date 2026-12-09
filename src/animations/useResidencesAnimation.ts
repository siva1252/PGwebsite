import { useLayoutEffect, type RefObject } from 'react'
import { gsap, ScrollTrigger } from './gsap'

const EASE = 'power3.out'
/** Must stay in sync with the residences mobile media query in global.css. */
const DESKTOP = '(min-width: 901px) and (min-height: 600px)'
/** Phones/tablets in portrait: vertical scroll drives the gallery, as on desktop. */
const MOBILE_PINNED = '(max-width: 900px) and (min-height: 600px)'
/** Short landscape screens can't fit the pinned gallery, so they keep native swipe. */
const MOBILE_SWIPE = '(max-height: 599px)'
const MOBILE = `${MOBILE_PINNED}, ${MOBILE_SWIPE}`

const pad = (value: number) => String(value).padStart(2, '0')

export function useResidencesAnimation(scope: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const root = scope.current
    if (!root) return

    const q = gsap.utils.selector(root)
    const track = q('[data-res="track"]')[0] as HTMLElement | undefined
    const cards = q('[data-res="card"]') as HTMLElement[]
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
      if (label) label.textContent = `Showing residence ${next + 1} of ${total}`
      cards.forEach((card, index) => card.classList.toggle('is-active', index === next))
    }

    setPosition(0)

    const distance = () => Math.max(0, cards[total - 1].offsetLeft - cards[0].offsetLeft)

    /** Pins the section and maps vertical scroll onto horizontal track travel. */
    const createTravel = (start: string | (() => string)) => {
      root.classList.add('is-pinned')
      return gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start,
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => setPosition(self.progress * (total - 1)),
          onRefresh: (self) => setPosition(self.progress * (total - 1)),
        },
      })
    }

    // Keyboard users: bring a focused card into view by scrolling to its pinned position.
    const focusHandler = (travel: gsap.core.Tween) => (event: FocusEvent) => {
      const card = (event.target as HTMLElement).closest<HTMLElement>('[data-res="card"]')
      const index = card ? cards.indexOf(card) : -1
      const trigger = travel.scrollTrigger
      if (index < 0 || !trigger) return
      const top = trigger.start + (trigger.end - trigger.start) * (index / Math.max(1, total - 1))
      window.scrollTo({ top, behavior: 'instant' })
    }

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add(DESKTOP, () => {
        const travel = createTravel('top top')

        cards.forEach((card) => {
          gsap.fromTo(
            card.querySelector('.cs-collage__secondary'),
            { y: 12 },
            {
              y: -12,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                containerAnimation: travel,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            },
          )
        })

        gsap
          .timeline({ scrollTrigger: { trigger: root, start: 'top 72%', once: true } })
          .from(q('[data-res="eyebrow"]'), { autoAlpha: 0, y: 12, duration: 0.6, ease: EASE })
          .from(
            q('[data-reveal="line"]'),
            { yPercent: 105, duration: 0.85, ease: EASE, stagger: 0.12 },
            '-=0.35',
          )
          .from(
            q('[data-res="copy"], [data-res="meta"]'),
            { autoAlpha: 0, y: 16, duration: 0.7, ease: EASE, stagger: 0.1 },
            '-=0.5',
          )
          .fromTo(
            cards[0].querySelector('.cs-collage__main'),
            { clipPath: 'inset(0% 100% 0% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.15, ease: 'power3.inOut' },
            0.15,
          )
          .from(
            cards[0].querySelector('.cs-collage__image'),
            { scale: 1.06, duration: 1.4, ease: EASE },
            0.15,
          )
          .from(
            cards.map((card, index) =>
              index === 0 ? card.querySelector('.cs-collage__secondary') : card,
            ),
            { autoAlpha: 0, duration: 0.8, ease: EASE, stagger: 0.08 },
            0.75,
          )
          .from(
            cards[0].querySelector('.cs-res-card__info'),
            { autoAlpha: 0, y: 14, duration: 0.7, ease: EASE },
            0.85,
          )

        const onFocusIn = focusHandler(travel)
        track.addEventListener('focusin', onFocusIn)

        return () => {
          track.removeEventListener('focusin', onFocusIn)
          root.classList.remove('is-pinned')
          setPosition(0)
        }
      })

      mm.add(MOBILE_PINNED, () => {
        // Pin once the gallery reaches the header, so cards and progress stay fully visible.
        const header = document.querySelector<HTMLElement>('.cs-header')
        const gallery = q('[data-res="viewport"]')[0] as HTMLElement | undefined
        const travel = createTravel(
          () => `top+=${(gallery?.offsetTop ?? 0) - (header?.offsetHeight ?? 0) - 16} top`,
        )
        const onFocusIn = focusHandler(travel)
        track.addEventListener('focusin', onFocusIn)

        return () => {
          track.removeEventListener('focusin', onFocusIn)
          root.classList.remove('is-pinned')
          setPosition(0)
        }
      })

      mm.add(MOBILE_SWIPE, () => {
        let frame = 0

        const measure = () => {
          frame = 0
          const max = track.scrollWidth - track.clientWidth
          const step = total > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : 1
          const position = track.scrollLeft >= max - 2 ? total - 1 : track.scrollLeft / step
          setPosition(position)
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

      mm.add(MOBILE, () => {
        const groups = [
          q('.cs-residences__intro')[0],
          q('[data-res="viewport"]')[0],
          q('[data-res="meta"]')[0],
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
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh()
    })

    return () => {
      cancelled = true
      ctx.revert()
    }
  }, [scope])
}
