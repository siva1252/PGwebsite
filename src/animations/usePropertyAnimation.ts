import { useLayoutEffect, type RefObject } from 'react'
import { gsap, ScrollTrigger } from './gsap'

const EASE = 'power3.out'

/**
 * Restrained reveals for the property detail page — a staged hero entrance,
 * then quiet scroll reveals; no pins. Content is only hidden by GSAP itself,
 * so it stays visible if the script never runs or motion is reduced.
 */
export function usePropertyAnimation(scope: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const root = scope.current
    if (!root) return

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      const q = gsap.utils.selector(root)

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap
          .timeline({ delay: 0.15 })
          .from(q('[data-pdp="hero"]'), {
            autoAlpha: 0,
            y: 16,
            duration: 0.8,
            ease: EASE,
            stagger: 0.08,
          })
          .fromTo(
            q('[data-pdp="hero-media"]'),
            { clipPath: 'inset(100% 0% 0% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.1,
              ease: 'power3.inOut',
              stagger: 0.1,
              clearProps: 'clipPath',
            },
            0.2,
          )

        q('[data-pdp="reveal"]').forEach((target) => {
          gsap.from(target, {
            autoAlpha: 0,
            y: 18,
            duration: 0.7,
            ease: EASE,
            scrollTrigger: { trigger: target, start: 'top 88%', once: true },
          })
        })

        q('[data-pdp="media"]').forEach((target) => {
          gsap.fromTo(
            target,
            { clipPath: 'inset(0% 0% 100% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.05,
              ease: 'power3.inOut',
              clearProps: 'clipPath',
              scrollTrigger: { trigger: target, start: 'top 85%', once: true },
            },
          )
        })
      })
    }, root)

    // Lazy images can shift later triggers; re-measure once each one settles.
    let frame = 0
    const refresh = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => ScrollTrigger.refresh())
    }
    const pending = Array.from(root.querySelectorAll('img')).filter((image) => !image.complete)
    pending.forEach((image) => image.addEventListener('load', refresh, { once: true }))

    return () => {
      pending.forEach((image) => image.removeEventListener('load', refresh))
      cancelAnimationFrame(frame)
      ctx.revert()
    }
  }, [scope])
}
