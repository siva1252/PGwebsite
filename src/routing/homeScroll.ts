const KEY = 'cs-home-scroll'

/** Saved before leaving the homepage so browser Back lands on the same spot. */
export function rememberHomeScroll() {
  try {
    sessionStorage.setItem(KEY, String(Math.round(window.scrollY)))
  } catch {
    /* storage unavailable — Back falls back to the top of the page */
  }
}

export function readHomeScroll(): number | null {
  try {
    const value = sessionStorage.getItem(KEY)
    return value === null ? null : Number(value)
  } catch {
    return null
  }
}

export function clearHomeScroll() {
  try {
    sessionStorage.removeItem(KEY)
  } catch {
    /* nothing stored */
  }
}
