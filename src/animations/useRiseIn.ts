import { useLayoutEffect, type RefObject } from 'react'
import { gsap } from './gsap'

/** Every `[data-rise]` block inside the section rises in gently, once. */
export function useRiseIn(scope: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const root = scope.current
    if (!root) return

    const ctx = gsap.context(() => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        root.querySelectorAll('[data-rise]').forEach((block) =>
          gsap.from(block, {
            autoAlpha: 0,
            y: 16,
            duration: 0.6,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: block, start: 'top 88%', once: true },
          }),
        )
      })
    }, root)

    return () => ctx.revert()
  }, [scope])
}
