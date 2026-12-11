import { useLayoutEffect, type RefObject } from 'react'
import { gsap } from './gsap'

const EASE = 'power3.out'
const START = 'top 78%'

export function useAboutAnimation(scope: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const root = scope.current
    if (!root) return

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      const q = gsap.utils.selector(root)

      mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
        gsap
          .timeline({ scrollTrigger: { trigger: q('[data-about="intro"]')[0], start: START, once: true } })
          .from(q('[data-about="eyebrow"]'), { autoAlpha: 0, y: 12, duration: 0.6, ease: EASE })
          .from(
            q('[data-reveal="line"]'),
            { yPercent: 105, duration: 0.8, ease: EASE, stagger: 0.12 },
            '-=0.35',
          )

        const story = q('[data-about="story"]')[0]
        gsap
          .timeline({ scrollTrigger: { trigger: story, start: START, once: true } })
          .fromTo(
            q('[data-about="main"] [data-reveal="frame"]'),
            { clipPath: 'inset(100% 0% 0% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.05, ease: 'power3.inOut' },
          )
          .from(
            q('[data-about="main"] [data-reveal="image"]'),
            { scale: 1.04, duration: 1.3, ease: EASE },
            0,
          )
          .from(
            q('[data-about="copy"]'),
            { autoAlpha: 0, y: 18, duration: 0.7, ease: EASE, stagger: 0.09 },
            0.25,
          )
          .fromTo(
            q('[data-about="detail"] [data-reveal="frame"]'),
            { clipPath: 'inset(0% 0% 100% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.95, ease: 'power3.inOut' },
            0.45,
          )

        gsap.from(q('[data-about="fact"]'), {
          autoAlpha: 0,
          y: 16,
          duration: 0.7,
          ease: EASE,
          stagger: 0.1,
          scrollTrigger: { trigger: q('[data-about="facts"]')[0], start: 'top 85%', once: true },
        })

        gsap
          .timeline({ scrollTrigger: { trigger: q('[data-about="statement"]')[0], start: 'top 82%', once: true } })
          .from(q('[data-about="divider"]'), { scaleX: 0, duration: 0.9, ease: EASE })
          .from(q('[data-reveal="statement"]'), { autoAlpha: 0, y: 20, duration: 0.85, ease: EASE }, '-=0.55')

        gsap.from(q('[data-about="next"]'), {
          autoAlpha: 0,
          y: 16,
          duration: 0.7,
          ease: EASE,
          stagger: 0.08,
          scrollTrigger: { trigger: q('[data-about="next-wrap"]')[0], start: 'top 85%', once: true },
        })
      })

      mm.add('(max-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
        const groups = [
          q('[data-about="intro"]')[0],
          q('[data-about="story"]')[0],
          q('[data-about="facts"]')[0],
          q('[data-about="statement"]')[0],
          q('[data-about="next-wrap"]')[0],
        ]

        groups.forEach((group) => {
          if (!group) return
          gsap.from(group, {
            autoAlpha: 0,
            y: 14,
            duration: 0.55,
            ease: EASE,
            scrollTrigger: { trigger: group, start: 'top 88%', once: true },
          })
        })
      })
    }, root)

    return () => ctx.revert()
  }, [scope])
}
