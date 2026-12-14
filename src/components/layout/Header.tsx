import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { navItems, profile, sectionNumber, sectionTotal } from '@/content/profile'
import { useT } from '@/app/providers/locale-context'
import { useActiveSection } from '@/hooks/useActiveSection'
import { cn } from '@/lib/cn'
import { MenuOverlay } from './MenuOverlay'

const SECTION_IDS = navItems.map((item) => item.id)

/** Three floating pills instead of a bar: the signature on the left, a
 *  running "where am I" tracker in the middle, the menu on the right. Each
 *  pill carries its own paper, so it stays legible over cobalt and night
 *  bands alike. The whole thing tucks away while scrolling down. */
export function Header() {
  const t = useT()
  const [menuOpen, setMenuOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const barRef = useRef<HTMLSpanElement>(null)
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const active = useActiveSection(isHome ? SECTION_IDS : [], pathname)
  const activeItem = navItems.find((item) => item.id === active)

  useEffect(() => {
    let last = window.scrollY
    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const y = window.scrollY
        const max = document.documentElement.scrollHeight - window.innerHeight
        barRef.current?.style.setProperty('transform', `scaleX(${max > 0 ? y / max : 0})`)
        if (Math.abs(y - last) > 6) {
          setHidden(y > last && y > 240)
          last = y
        }
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const pill =
    'rounded-full border border-line/10 bg-bg/80 backdrop-blur-xl shadow-[0_8px_30px_-18px_rgb(0_0_0/0.45)]'

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-bg"
      >
        {t({ pt: 'Pular para o conteúdo', en: 'Skip to content' })}
      </a>

      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] print:hidden',
          hidden && !menuOpen ? '-translate-y-[120%]' : 'translate-y-0',
        )}
      >
        <div className="mx-auto flex max-w-[96rem] items-center justify-between gap-3 px-3 pt-3 sm:px-5 sm:pt-4">
          <Link
            to="/"
            className={cn(pill, 'group flex items-center gap-3 py-1.5 pl-1.5 pr-4 text-ink')}
            aria-label={`${profile.name} — ${t({ pt: 'início', en: 'home' })}`}
          >
            <span className="grid h-8 w-8 place-items-center rounded-full bg-cobalt font-display text-[1.05rem] italic text-on-cobalt transition-transform duration-500 group-hover:rotate-[-12deg]">
              {profile.initials}
            </span>
            <span className="font-display text-xl leading-none">{profile.name}</span>
          </Link>

          {isHome && (
            <div
              className={cn(
                pill,
                'relative hidden overflow-hidden px-4 py-2.5 md:flex md:items-center md:gap-3',
              )}
              aria-hidden
            >
              <span className="kicker tabular-nums text-brand-500">
                {activeItem ? sectionNumber(activeItem.id) : '00'}
                <span className="text-ink-subtle"> / {sectionTotal}</span>
              </span>
              <span className="kicker min-w-[7.5rem] text-ink">
                {activeItem ? t(activeItem.label) : t({ pt: 'Início', en: 'Intro' })}
              </span>
              <span
                ref={barRef}
                className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-cobalt"
              />
            </div>
          )}

          <div className="flex items-center gap-2">
            <Link
              to="/cv"
              className={cn(
                pill,
                'kicker hidden px-4 py-3 text-ink transition hover:text-brand-500 sm:inline-flex',
              )}
            >
              {t({ pt: 'Currículo', en: 'Resume' })}
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-haspopup="dialog"
              className="group flex items-center gap-3 rounded-full bg-cobalt py-1.5 pl-4 pr-1.5 text-on-cobalt shadow-[0_10px_30px_-12px_rgb(var(--cobalt)/0.8)] transition hover:-translate-y-0.5"
            >
              <span className="kicker">{t({ pt: 'Menu', en: 'Menu' })}</span>
              <span className="grid h-8 w-8 place-items-center rounded-full bg-on-cobalt text-cobalt">
                <span className="flex w-3.5 flex-col gap-[3px]">
                  <span className="h-[1.5px] w-full bg-current transition-transform duration-300 group-hover:translate-x-[2px]" />
                  <span className="h-[1.5px] w-2/3 bg-current transition-all duration-300 group-hover:w-full" />
                </span>
              </span>
            </button>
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
