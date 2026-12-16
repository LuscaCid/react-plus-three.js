import { useEffect, useState } from 'react'

/** Id of the section that currently owns the middle band of the viewport.
 *
 *  Sections can mount late (Products is lazy-loaded behind Suspense), so the
 *  hook keeps watching the DOM and starts observing each section as soon as
 *  it appears. Between two sections the last one stays active; only above the
 *  first section (the intro) does it fall back to null. */
export function useActiveSection(ids: string[], key?: string): string | null {
  const [active, setActive] = useState<string | null>(null)
  const signature = ids.join('|')

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const wanted = signature.split('|').filter(Boolean)
    if (wanted.length === 0) {
      setActive(null)
      return
    }

    const visible = new Map<string, number>()
    const observed = new Set<string>()

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.boundingClientRect.top)
          else visible.delete(entry.target.id)
        }
        // The lowest section whose top has crossed the band wins, which keeps
        // the label stable while a tall section scrolls through.
        let best: string | null = null
        let bestTop = -Infinity
        for (const [id, top] of visible) {
          if (top > bestTop) {
            best = id
            bestTop = top
          }
        }
        if (best) {
          setActive(best)
          return
        }
        // Nothing in the band: above the first section means the intro.
        const first = document.getElementById(wanted[0] ?? '')
        if (first && first.getBoundingClientRect().top > window.innerHeight / 2) setActive(null)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )

    const attach = () => {
      for (const id of wanted) {
        if (observed.has(id)) continue
        const node = document.getElementById(id)
        if (node) {
          observed.add(id)
          io.observe(node)
        }
      }
      return observed.size === wanted.length
    }

    let mo: MutationObserver | null = null
    if (!attach()) {
      mo = new MutationObserver(() => {
        if (attach()) mo?.disconnect()
      })
      mo.observe(document.body, { childList: true, subtree: true })
    }

    return () => {
      io.disconnect()
      mo?.disconnect()
    }
  }, [signature, key])

  return active
}
