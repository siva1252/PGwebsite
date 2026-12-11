import { useLayoutEffect, type RefObject } from 'react'
import { gsap } from './gsap'

const EASE = 'power3.out'
const DESKTOP = '(min-width: 901px) and (prefers-reduced-motion: no-preference)'
const MOBILE = '(max-width: 900px) and (prefers-reduced-motion: no-preference)'

/** Runs `setup` in a reverted-on-unmount GSAP context scoped to `scope`. */
function useScopedAnimation(
  scope: RefObject<HTMLElement | null>,
  setup: (q: (selector: string) => Element[], mm: gsap.MatchMedia) => void,
) {
  useLayoutEffect(() => {
    const root = scope.current
    if (!root) return
    const ctx = gsap.context(() => setup(gsap.utils.selector(root), gsap.matchMedia()), root)
    return () => ctx.revert()
  }, [scope, setup])
}

const fadeUpOnEnter = (targets: Element[], start = 'top 88%') => {
  targets.forEach((target) =>
    gsap.from(target, {
      autoAlpha: 0,
      y: 14,
      duration: 0.55,
      ease: EASE,
      scrollTrigger: { trigger: target, start, once: true },
    }),
  )
}

const contactSetup = (q: (selector: string) => Element[], mm: gsap.MatchMedia) => {
  mm.add(DESKTOP, () => {
    gsap
      .timeline({ scrollTrigger: { trigger: q('[data-contact="intro"]')[0], start: 'top 78%', once: true } })
      .from(q('[data-contact="eyebrow"]'), { autoAlpha: 0, y: 12, duration: 0.6, ease: EASE })
      .from(q('[data-contact="intro"] [data-reveal="line"]'), { yPercent: 105, duration: 0.85, ease: EASE, stagger: 0.12 }, '-=0.35')
      .from(q('[data-contact="description"]'), { autoAlpha: 0, y: 16, duration: 0.7, ease: EASE }, '-=0.45')
      .from(q('[data-contact="detail"]'), { autoAlpha: 0, y: 16, duration: 0.6, ease: EASE, stagger: 0.09 }, '-=0.35')
      .from(q('[data-contact="closing"]'), { autoAlpha: 0, y: 12, duration: 0.6, ease: EASE }, '-=0.25')

    gsap
      .timeline({ scrollTrigger: { trigger: q('[data-contact="panel"]')[0], start: 'top 75%', once: true } })
      .fromTo(
        q('[data-contact="panel"]'),
        { clipPath: 'inset(0% 0% 0% 6%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power3.inOut' },
      )
      .from(q('[data-contact="panel-head"]'), { autoAlpha: 0, y: 14, duration: 0.65, ease: EASE }, 0.3)
      .from(q('[data-contact="field"]'), { autoAlpha: 0, y: 14, duration: 0.55, ease: EASE, stagger: 0.06 }, 0.45)
  })

  mm.add(MOBILE, () => {
    fadeUpOnEnter([
      ...q('[data-contact="intro"]'),
      ...q('[data-contact="detail"]'),
      ...q('[data-contact="closing"]'),
      ...q('[data-contact="panel-head"]'),
      ...q('[data-contact="field"]'),
    ])
  })
}

const locationSetup = (q: (selector: string) => Element[], mm: gsap.MatchMedia) => {
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    gsap
      .timeline({ scrollTrigger: { trigger: q('[data-location="map"]')[0], start: 'top 82%', once: true } })
      .fromTo(
        q('[data-location="map"]'),
        { clipPath: 'inset(0% 0% 100% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.05, ease: 'power3.inOut' },
      )
      .from(q('[data-location="copy"]'), { autoAlpha: 0, y: 16, duration: 0.7, ease: EASE, stagger: 0.08 }, 0.3)
  })
}

const footerSetup = (q: (selector: string) => Element[], mm: gsap.MatchMedia) => {
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.from(q('[data-footer="col"]'), {
      autoAlpha: 0,
      y: 18,
      duration: 0.65,
      ease: EASE,
      stagger: 0.09,
      scrollTrigger: { trigger: q('.cs-footer__cols')[0], start: 'top 90%', once: true },
    })

    gsap
      .timeline({ scrollTrigger: { trigger: q('[data-footer="wordmark"]')[0], start: 'top 95%', once: true } })
      .from(q('[data-footer="wordmark"]'), { yPercent: 45, autoAlpha: 0, duration: 1.1, ease: EASE })
      .from(q('[data-footer="rule"]'), { scaleX: 0, duration: 1, ease: 'power3.inOut' }, '-=0.7')
      .from(q('.cs-footer__bottom'), { autoAlpha: 0, duration: 0.6, ease: 'power2.out' }, '-=0.45')
  })
}

export const useContactAnimation = (scope: RefObject<HTMLElement | null>) =>
  useScopedAnimation(scope, contactSetup)

export const useLocationAnimation = (scope: RefObject<HTMLElement | null>) =>
  useScopedAnimation(scope, locationSetup)

export const useFooterAnimation = (scope: RefObject<HTMLElement | null>) =>
  useScopedAnimation(scope, footerSetup)
