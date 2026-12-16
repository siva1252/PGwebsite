import { gsap, ScrollTrigger } from './gsap'

/** Gap between neighbours that arrive together; one cascade stays under about 300ms. */
const STEP = 0.06
const CASCADE = 0.3

export const stagger = (count: number) => Math.min(STEP, CASCADE / Math.max(1, count - 1))

/**
 * Each item rises in when it is scrolled to, so nothing plays off screen in tall
 * phone layouts. Items that arrive together follow one another.
 * Call inside a gsap context: reverting it also restores items that have not risen yet.
 */
export function riseEach(items: Element[]) {
  if (!items.length) return
  gsap.set(items, { autoAlpha: 0, y: 16 })
  ScrollTrigger.batch(items, {
    start: 'top 92%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        autoAlpha: 1,
        y: 0,
        duration: 0.5,
        ease: 'power3.out',
        stagger: stagger(batch.length),
        clearProps: 'transform,opacity,visibility',
      }),
  })
}
