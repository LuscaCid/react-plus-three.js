import Lenis from 'lenis'

/** One Lenis instance for the whole app. It drives the native window scroll,
 *  so every `scroll` listener and IntersectionObserver keeps working as-is;
 *  Lenis only eases the movement between wheel ticks.
 *
 *  Visitors who ask for reduced motion never get an instance: the page then
 *  scrolls natively and `scrollToHash` falls back to an instant jump. */
let lenis: Lenis | null = null
let frame = 0

const HEADER_OFFSET = -24

export function startSmoothScroll(): () => void {
  if (lenis || typeof window === 'undefined') return () => {}
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}

  lenis = new Lenis({
    lerp: 0.085,
    wheelMultiplier: 0.95,
    // Touch keeps the platform's own momentum; easing it feels laggy on phones.
    syncTouch: false,
  })

  const raf = (time: number) => {
    lenis?.raf(time)
    frame = requestAnimationFrame(raf)
  }
  frame = requestAnimationFrame(raf)

  // In-page anchors go through Lenis so the jump is eased like the wheel.
  const onClick = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey) return
    const anchor = (event.target as Element | null)?.closest?.('a[href^="#"]')
    if (!anchor) return
    const hash = anchor.getAttribute('href')
    if (!hash || hash === '#') return
    if (scrollToHash(hash)) {
      event.preventDefault()
      history.replaceState(null, '', hash)
    }
  }
  document.addEventListener('click', onClick)

  return () => {
    document.removeEventListener('click', onClick)
    cancelAnimationFrame(frame)
    lenis?.destroy()
    lenis = null
  }
}

/** Scrolls to `#id`. Returns false when the target is not on this page. */
export function scrollToHash(hash: string, immediate = false): boolean {
  const target = document.querySelector<HTMLElement>(hash)
  if (!target) return false
  if (lenis) {
    lenis.scrollTo(target, { offset: HEADER_OFFSET, immediate, duration: 1.4 })
  } else {
    const top = target.getBoundingClientRect().top + window.scrollY + HEADER_OFFSET
    window.scrollTo({ top, behavior: 'auto' })
  }
  return true
}

/** Overlays (the menu) freeze the page behind them. */
export function setSmoothScrollPaused(paused: boolean) {
  if (!lenis) return
  if (paused) lenis.stop()
  else lenis.start()
}
