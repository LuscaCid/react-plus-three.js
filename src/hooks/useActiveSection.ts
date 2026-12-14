import { useEffect, useState } from 'react'

/** Id of the section that currently owns the middle band of the viewport.
 *  Re-observes when the route changes, since the sections mount and unmount. */
export function useActiveSection(ids: string[], key?: string): string | null {
  const [active, setActive] = useState<string | null>(null)
  const signature = ids.join('|')

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const nodes = signature
      .split('|')
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null)
    if (nodes.length === 0) {
      setActive(null)
      return
    }

    const visible = new Map<string, number>()
    const observer = new IntersectionObserver(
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
        setActive(best)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [signature, key])

  return active
}
