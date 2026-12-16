import { useLayoutEffect, type RefObject } from 'react'
import { gsap } from './gsap'
import { riseEach, stagger } from './riseEach'

const EASE = 'power3.out'
const STEP = 0.06

/**
 * Scroll-in motion for a section, each block playing once:
 *
 *   data-rise           the block rises in
 *   data-rise="group"   its children rise one after another, each as it is reached
 *   data-rise="lines"   its [data-reveal="line"]s rise out of their masks
 *   data-rise="wipe"    its [data-reveal="frame"]s wipe open in turn while the photos settle
 *   data-rise="letters" its children rise out of the block's own mask, letter by letter
 *
 * Content is only ever hidden by GSAP, and nothing runs for prefers-reduced-motion.
 */
export function useRiseIn(scope: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const root = scope.current
    if (!root) return

    const ctx = gsap.context(() => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        root.querySelectorAll<HTMLElement>('[data-rise]').forEach((block) => {
          const scrollTrigger = { trigger: block, start: 'top 85%', once: true }
          const kind = block.dataset.rise

          if (kind === 'lines' || kind === 'letters') {
            const parts = Array.from(kind === 'letters' ? block.children : block.querySelectorAll('[data-reveal="line"]'))
            gsap.from(parts, {
              yPercent: 105,
              duration: 0.6,
              ease: EASE,
              stagger: stagger(parts.length),
              clearProps: 'transform',
              scrollTrigger,
            })
            return
          }

          if (kind === 'wipe') {
            gsap
              .timeline({ scrollTrigger })
              .fromTo(
                block.querySelectorAll('[data-reveal="frame"]'),
                { clipPath: 'inset(100% 0% 0% 0%)' },
                { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: 'power3.inOut', stagger: STEP, clearProps: 'clipPath' },
              )
              .from(
                block.querySelectorAll('[data-reveal="image"]'),
                // Cleared at the end so the hover zoom can take over.
                { scale: 1.08, duration: 0.9, ease: EASE, stagger: STEP, clearProps: 'transform' },
                0,
              )
            return
          }

          riseEach(kind === 'group' ? Array.from(block.children) : [block])
        })
      })
    }, root)

    return () => ctx.revert()
  }, [scope])
}
