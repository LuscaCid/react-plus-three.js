import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { navItems, profile } from '@/content/profile'
import { useT } from '@/app/providers/locale-context'
import { useActiveSection } from '@/hooks/useActiveSection'
import { Glass } from '@/components/liquid/Glass'
import { cn } from '@/lib/cn'
import { MenuOverlay } from './MenuOverlay'

const SECTION_IDS = navItems.map((item) => item.id)

/** A floating glass dock, never a bar. The page scrolls under it the whole
 *  time, which is the point: you watch the content bend through the rims.
 *
 *  In the middle sits a tab strip with a droplet lens that slides to the
 *  section in view, magnifying its label, and stretches while it travels. */
export function Header() {
  const t = useT()
  const [menuOpen, setMenuOpen] = useState(false)
  const [compact, setCompact] = useState(false)
  const barRef = useRef<HTMLSpanElement>(null)
  const navRef = useRef<HTMLDivElement>(null)
  const [lens, setLens] = useState<{ x: number; w: number } | null>(null)
  const [moving, setMoving] = useState(false)
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const active = useActiveSection(isHome ? SECTION_IDS : [], pathname)

  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const y = window.scrollY
        const max = document.documentElement.scrollHeight - window.innerHeight
        barRef.current?.style.setProperty('transform', `scaleX(${max > 0 ? y / max : 0})`)
        setCompact(y > 80)
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  // Park the lens over the active tab; it stretches for a beat while moving.
  useLayoutEffect(() => {
    const nav = navRef.current
    if (!nav) return
    const place = () => {
      const target = active ? nav.querySelector<HTMLElement>(`[data-tab="${active}"]`) : null
      setLens(target ? { x: target.offsetLeft, w: target.offsetWidth } : null)
    }
    place()
    setMoving(true)
    const timer = window.setTimeout(() => setMoving(false), 420)
    window.addEventListener('resize', place)
    document.fonts?.ready.then(place).catch(() => {})
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('resize', place)
    }
  }, [active, t])

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-bg"
      >
        {t({ pt: 'Pular para o conteúdo', en: 'Skip to content' })}
      </a>

      <header className="hdr pointer-events-none fixed inset-x-0 top-0 z-50 print:hidden">
        <div
          className={cn(
            'mx-auto flex max-w-content items-center justify-between gap-3 px-3 transition-[padding] duration-500 sm:px-5',
            compact ? 'pt-2 sm:pt-3' : 'pt-3 sm:pt-5',
          )}
        >
          <Glass
            as={Link}
            to="/"
            shape="pill"
            interactive
            frost={8}
            className="group pointer-events-auto flex items-center gap-3 py-1.5 pl-1.5 pr-4 text-ink"
            aria-label={`${profile.name} — ${t({ pt: 'início', en: 'home' })}`}
          >
            <span className="relative z-[4] grid h-8 w-8 place-items-center rounded-full bg-cobalt font-display text-[1.05rem] italic text-on-cobalt shadow-[inset_0_1px_1px_rgb(255_255_255/0.6),0_6px_14px_-6px_rgb(var(--cobalt)/0.9)] transition-transform duration-500 group-hover:rotate-[-12deg]">
              {profile.initials}
            </span>
            <span className="relative z-[4] font-display text-xl leading-none">{profile.name}</span>
          </Glass>

          {isHome && (
            <Glass
              shape="pill"
              frost={10}
              className="pointer-events-auto relative hidden overflow-hidden p-1 lg:block"
            >
              <nav
                ref={navRef}
                aria-label={t({ pt: 'Seções', en: 'Sections' })}
                className="relative flex items-center"
              >
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    data-tab={item.id}
                    aria-current={item.id === active ? 'location' : undefined}
                    className={cn(
                      'relative z-[2] rounded-full px-4 py-2 text-[0.8rem] font-medium transition-colors duration-300',
                      item.id === active ? 'text-brand-500' : 'text-ink-muted hover:text-ink',
                    )}
                  >
                    {t(item.label)}
                  </a>
                ))}

                {lens && (
                  <Glass
                    shape="pill"
                    profile="lens"
                    frost={0}
                    chroma={0.2}
                    refraction={14}
                    className={cn(
                      'pointer-events-none absolute inset-y-0 left-0 z-[5] transition-[transform,width] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
                    )}
                    style={
                      {
                        width: lens.w,
                        transform: `translateX(${lens.x}px) scale(${moving ? '1.12, 0.9' : '1, 1'})`,
                        '--g-fill-a1': 0.08,
                        '--g-fill-a2': 0.02,
                      } as CSSProperties
                    }
                  />
                )}
              </nav>
              <span
                ref={barRef}
                aria-hidden
                className="absolute inset-x-5 bottom-0 z-[6] h-[2px] origin-left scale-x-0 rounded-full bg-cobalt"
              />
            </Glass>
          )}

          <div className="pointer-events-auto flex items-center gap-2">
            <Glass
              as={Link}
              to="/cv"
              shape="pill"
              interactive
              frost={8}
              className="kicker hidden px-4 py-3 text-ink sm:inline-flex"
            >
              <span className="relative z-[4]">{t({ pt: 'Currículo', en: 'Resume' })}</span>
            </Glass>
            <Glass
              as="button"
              type="button"
              shape="pill"
              tint="cobalt"
              interactive
              frost={6}
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-haspopup="dialog"
              className="group flex items-center gap-3 py-1.5 pl-4 pr-1.5"
            >
              <span className="kicker relative z-[4]">{t({ pt: 'Menu', en: 'Menu' })}</span>
              <span className="relative z-[4] grid h-8 w-8 place-items-center rounded-full bg-on-cobalt text-cobalt">
                <span className="flex w-3.5 flex-col gap-[3px]">
                  <span className="h-[1.5px] w-full bg-current transition-transform duration-300 group-hover:translate-x-[2px]" />
                  <span className="h-[1.5px] w-2/3 bg-current transition-all duration-300 group-hover:w-full" />
                </span>
              </span>
            </Glass>
          </div>
        </div>
      </header>

      <MenuOverlay
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        isHome={isHome}
        active={active}
      />
    </>
  )
}
