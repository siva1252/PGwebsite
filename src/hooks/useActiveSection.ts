import { useEffect, useState } from 'react'

const BAND = 0.4

/**
 * Id of the last homepage section whose top has passed a line 40% down the
 * viewport. One observer watching a thin band at that line only signals when
 * the answer may have changed, so rects are read on crossings, not every scroll.
 * `aliases` map sections without a nav link (e.g. the map under Contact) onto
 * the link they belong to; the footer keeps the last section active.
 */
export function useActiveSection(
  ids: readonly string[],
  { enabled = true, aliases = {} }: { enabled?: boolean; aliases?: Record<string, string> } = {},
) {
  const [active, setActive] = useState<string | null>(null)
  const key = [...ids, ...Object.entries(aliases).flat()].join('|')

  useEffect(() => {
    if (!enabled) return
    const targets = [...ids, ...Object.keys(aliases)]
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null)
    if (!targets.length) return

    const update = () => {
      const line = window.innerHeight * BAND
      let current: HTMLElement | null = null
      for (const target of targets) {
        const top = target.getBoundingClientRect().top
        if (top <= line && (!current || top >= current.getBoundingClientRect().top)) current = target
      }
      setActive(current ? (aliases[current.id] ?? current.id) : null)
    }

    const observer = new IntersectionObserver(update, {
      rootMargin: `-${BAND * 100}% 0px -${100 - BAND * 100 - 1}% 0px`,
    })
    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
    // `key` captures ids and aliases by value.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, key])

  return enabled ? active : null
}
