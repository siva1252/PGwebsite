import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLayoutEffect, type RefObject } from 'react'

gsap.registerPlugin(ScrollTrigger)

const EASE = 'power3.out'
const WIPE = 'power3.inOut'
const DESKTOP = '(min-width: 901px) and (prefers-reduced-motion: no-preference)'
const MOBILE = '(max-width: 900px) and (prefers-reduced-motion: no-preference)'
const MOTION = '(prefers-reduced-motion: no-preference)'

const SHUT = {
  bottom: 'inset(100% 0% 0% 0%)',
  top: 'inset(0% 0% 100% 0%)',
  left: 'inset(0% 100% 0% 0%)',
} as const
const OPEN = 'inset(0% 0% 0% 0%)'

type Q = (selector: string) => Element[]

const once = (trigger: Element, start = 'top 78%') => ({ trigger, start, once: true })

/** Mobile treatment from the original site: each group simply fades up as it arrives. */
const fadeUp = (targets: Element[], start = 'top 88%') =>
  targets.forEach((target) =>
    gsap.from(target, {
      autoAlpha: 0,
      y: 14,
      duration: 0.55,
      ease: EASE,
      clearProps: 'transform',
      scrollTrigger: once(target, start),
    }),
  )

/**
 * The original site's motion language, driven by data attributes so components stay markup-only:
 *
 *   data-anim="header"   slides down once on load
 *   data-anim="hero"     photo wipes open top-down and settles; [data-anim-line] rises out of its
 *                        mask, then each [data-anim-item] rises in order
 *   data-anim="heading"  eyebrow fades, heading lines rise out of their masks, then the copy follows
 *   data-anim="reveal"   frame wipes open (data-anim-from = bottom | top | left) while its image settles
 *   data-anim="cards"    each child's [data-anim-frame] wipes open in turn, then [data-anim-info] rises
 *   data-anim="panel"    panel opens from the left edge, then its direct children rise in turn
 *   data-anim="stagger"  direct children rise one after another
 *   data-anim="fade"     rises in once
 *   data-anim="footer"   [data-anim-col] rise in turn, [data-anim-rule] draws across, [data-anim-bottom] fades
 *
 * Desktop gets the full choreography; phones get gentle fade-ups (the hero still plays, faster).
 * Nothing runs for prefers-reduced-motion, and content is only ever hidden by GSAP itself.
 */
export function usePageAnimation(scope: RefObject<HTMLElement | null>, key?: string) {
  useLayoutEffect(() => {
    const root = scope.current
    if (!root) return

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      const q = gsap.utils.selector(root) as Q

      mm.add(MOTION, () => {
        const mobile = window.matchMedia('(max-width: 900px)').matches
        const pace = mobile ? 0.65 : 1

        gsap.from(q('[data-anim="header"]'), { autoAlpha: 0, y: -12, duration: 0.8, ease: EASE, clearProps: 'transform' })

        q('[data-anim="hero"]').forEach((hero) => {
          const h = gsap.utils.selector(hero) as Q
          gsap
            .timeline({ delay: 0.15 })
            .fromTo(
              h('[data-anim-photo]'),
              { clipPath: SHUT.top },
              { clipPath: OPEN, duration: 1.1 * pace, ease: WIPE, clearProps: 'clipPath' },
              0,
            )
            .from(h('[data-anim-photo]'), { scale: 1.06, duration: 1.6 * pace, ease: EASE }, 0)
            .from(h('[data-anim-line]'), { yPercent: 105, duration: 0.85 * pace, ease: EASE, stagger: 0.12 }, 0.25 * pace)
            .from(
              h('[data-anim-item]'),
              { autoAlpha: 0, y: mobile ? 14 : 18, duration: 0.85 * pace, ease: EASE, stagger: 0.12 * pace, clearProps: 'transform' },
              0.16 * pace,
            )
        })
      })

      mm.add(DESKTOP, () => {
        q('[data-anim="heading"]').forEach((group) => {
          const g = gsap.utils.selector(group) as Q
          gsap
            .timeline({ scrollTrigger: once(group) })
            .from(g('.cs-eyebrow'), { autoAlpha: 0, y: 12, duration: 0.6, ease: EASE })
            .from(g('[data-anim-line]'), { yPercent: 105, duration: 0.6, ease: EASE, stagger: 0.06 }, '-=0.35')
            .from(
              g(':scope > :not(.cs-eyebrow):not(h1):not(h2)'),
              { autoAlpha: 0, y: 16, duration: 0.5, ease: EASE, stagger: 0.06, clearProps: 'transform' },
              '-=0.45',
            )
        })

        q('[data-anim="reveal"]').forEach((frame) => {
          const from = (frame.getAttribute('data-anim-from') ?? 'bottom') as keyof typeof SHUT
          const image = frame.querySelector('img')
          const tl = gsap
            .timeline({ scrollTrigger: once(frame, 'top 82%') })
            .fromTo(frame, { clipPath: SHUT[from] }, { clipPath: OPEN, duration: 1.05, ease: WIPE, clearProps: 'clipPath' })
          if (image) tl.from(image, { scale: 1.04, duration: 1.3, ease: EASE }, 0)
        })

        q('[data-anim="cards"]').forEach((list) => {
          const l = gsap.utils.selector(list) as Q
          gsap
            .timeline({ scrollTrigger: once(list, 'top 80%') })
            .from(list.children, { autoAlpha: 0, duration: 0.3, ease: 'power2.out', stagger: 0.06 })
            .fromTo(
              l('[data-anim-frame]'),
              { clipPath: SHUT.bottom },
              { clipPath: OPEN, duration: 0.7, ease: WIPE, stagger: 0.06, clearProps: 'clipPath' },
              0,
            )
            // Cleared at the end so the hover zoom can take over.
            .from(
              l('[data-anim-frame] img'),
              { scale: 1.08, duration: 0.9, ease: EASE, stagger: 0.06, clearProps: 'transform' },
              0,
            )
            .from(
              l('[data-anim-info]'),
              { autoAlpha: 0, y: 14, duration: 0.5, ease: EASE, stagger: 0.06, clearProps: 'transform' },
              0.25,
            )
        })

        q('[data-anim="panel"]').forEach((panel) => {
          gsap
            .timeline({ scrollTrigger: once(panel, 'top 75%') })
            .fromTo(panel, { clipPath: 'inset(0% 0% 0% 6%)' }, { clipPath: OPEN, duration: 1.1, ease: WIPE, clearProps: 'clipPath' })
            .from(
              panel.children,
              { autoAlpha: 0, y: 14, duration: 0.55, ease: EASE, stagger: 0.06, clearProps: 'transform' },
              0.3,
            )
        })

        q('[data-anim="stagger"]').forEach((group) => {
          gsap.from(group.children, {
            autoAlpha: 0,
            y: 16,
            duration: 0.7,
            ease: EASE,
            stagger: 0.09,
            clearProps: 'transform',
            scrollTrigger: once(group, 'top 85%'),
          })
        })

        q('[data-anim="fade"]').forEach((element) => {
          gsap.from(element, {
            autoAlpha: 0,
            y: 18,
            duration: 0.7,
            ease: EASE,
            clearProps: 'transform',
            scrollTrigger: once(element, 'top 88%'),
          })
        })

        q('[data-anim="footer"]').forEach((footer) => {
          const f = gsap.utils.selector(footer) as Q
          gsap
            .timeline({ scrollTrigger: once(footer, 'top 90%') })
            .from(f('[data-anim-col]'), { autoAlpha: 0, y: 18, duration: 0.65, ease: EASE, stagger: 0.09, clearProps: 'transform' })
            .from(f('[data-anim-rule]'), { scaleX: 0, transformOrigin: 'left center', duration: 1, ease: WIPE }, '-=0.4')
            .from(f('[data-anim-bottom]'), { autoAlpha: 0, duration: 0.6, ease: 'power2.out' }, '-=0.45')
        })
      })

      mm.add(MOBILE, () => {
        fadeUp([
          ...q('[data-anim="heading"]'),
          ...q('[data-anim="reveal"]'),
          ...q('[data-anim="cards"] > *'),
          ...q('[data-anim="panel"]'),
          ...q('[data-anim="stagger"] > *'),
          ...q('[data-anim="fade"]'),
          ...q('[data-anim="footer"] [data-anim-col]'),
        ])
      })
    }, root)

    // Fonts and lazy images shift later triggers; re-measure once they settle.
    let frame = 0
    let cancelled = false
    const refresh = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        if (!cancelled) ScrollTrigger.refresh()
      })
    }
    const pending = Array.from(root.querySelectorAll('img')).filter((image) => !image.complete)
    pending.forEach((image) => image.addEventListener('load', refresh, { once: true }))
    document.fonts?.ready.then(refresh)

    return () => {
      cancelled = true
      pending.forEach((image) => image.removeEventListener('load', refresh))
      cancelAnimationFrame(frame)
      ctx.revert()
    }
    // `key` re-runs the motion when the same component shows a different page.
  }, [scope, key])
}
