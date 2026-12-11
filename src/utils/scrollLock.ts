const LOCK_CLASS = 'cs-scroll-locked'

export const isPageScrollLocked = () => document.documentElement.classList.contains(LOCK_CLASS)

/** Locks page scrolling behind an overlay; the returned function unlocks and restores the position. */
export function lockPageScroll() {
  const html = document.documentElement
  const scrollY = window.scrollY
  html.style.setProperty('--cs-scrollbar-gap', `${window.innerWidth - html.clientWidth}px`)
  html.classList.add(LOCK_CLASS)

  return () => {
    html.classList.remove(LOCK_CLASS)
    html.style.removeProperty('--cs-scrollbar-gap')
    window.scrollTo({ top: scrollY, behavior: 'instant' })
  }
}
