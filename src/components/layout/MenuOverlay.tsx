import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowUpRight, X } from 'lucide-react'
import { navItems, profile, sectionNumber } from '@/content/profile'
import { useT } from '@/app/providers/locale-context'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'
import { useClock } from '@/hooks/useClock'
import { scrollToHash, setSmoothScrollPaused } from '@/lib/smooth-scroll'
import { cn } from '@/lib/cn'
import { ThemeToggle } from './ThemeToggle'
import { LocaleToggle } from './LocaleToggle'

interface MenuOverlayProps {
  open: boolean
  onClose: () => void
  isHome: boolean
  active: string | null
}

const EXIT_MS = 650

/** Full-screen cobalt index. It opens as a circle growing out of the menu
 *  button, lists the sections as numbered chapters in display type, and keeps
 *  the practical bits (contact, local time, theme, language) in a side column.
 *  Desktop and mobile share it: there is no separate mobile menu. */
export function MenuOverlay({ open, onClose, isHome, active }: MenuOverlayProps) {
  const t = useT()
  const navigate = useNavigate()
  const clock = useClock()
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  // Mounted stays true through the closing animation.
  const [mounted, setMounted] = useState(open)
  const [shown, setShown] = useState(false)

  useLockBodyScroll(open)

  useEffect(() => {
    if (open) {
      setMounted(true)
      setSmoothScrollPaused(true)
      const frame = requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)))
      return () => cancelAnimationFrame(frame)
    }
    setShown(false)
    setSmoothScrollPaused(false)
    const timer = window.setTimeout(() => setMounted(false), EXIT_MS)
    return () => window.clearTimeout(timer)
  }, [open])

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab') return
      const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      )
      if (!focusable || focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (!first || !last) return
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!mounted) return null

  const go = (event: React.MouseEvent, href: string) => {
    event.preventDefault()
    onClose()
    if (isHome) {
      // Wait for the scroll lock to release before moving the page.
      window.setTimeout(() => scrollToHash(href), 60)
    } else {
      navigate(`/${href}`)
    }
  }

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label={t({ pt: 'Menu', en: 'Menu' })}
      className="on-cobalt fixed inset-0 z-[80] overflow-y-auto print:hidden"
      style={{
        clipPath: shown
          ? 'circle(150% at calc(100% - 3.5rem) 2.4rem)'
          : 'circle(0% at calc(100% - 3.5rem) 2.4rem)',
        transition: `clip-path ${EXIT_MS}ms cubic-bezier(0.76, 0, 0.24, 1)`,
      }}
    >
      <div className="mx-auto flex min-h-full max-w-[96rem] flex-col px-5 pb-8 pt-4 sm:px-8">
        <div className="flex items-center justify-between">
          <span className="kicker opacity-80">
            {t({ pt: 'Índice', en: 'Index' })} — {profile.company}
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="group flex items-center gap-3 rounded-full bg-on-cobalt py-1.5 pl-4 pr-1.5 text-cobalt"
          >
            <span className="kicker">{t({ pt: 'Fechar', en: 'Close' })}</span>
            <span className="grid h-8 w-8 place-items-center rounded-full bg-cobalt text-on-cobalt transition-transform duration-500 group-hover:rotate-90">
              <X size={15} />
            </span>
          </button>
        </div>

        <div className="mt-10 grid flex-1 gap-12 lg:mt-14 lg:grid-cols-[1fr_20rem]">
          <nav aria-label={t({ pt: 'Seções', en: 'Sections' })}>
            <ol className="border-t border-on-cobalt/25">
              {navItems.map((item, index) => {
                const current = item.id === active
                return (
                  <li key={item.id} className="overflow-hidden border-b border-on-cobalt/25">
                    <a
                      href={isHome ? item.href : `/${item.href}`}
                      onClick={(event) => go(event, item.href)}
                      aria-current={current ? 'location' : undefined}
                      className="group flex items-baseline gap-4 py-3 sm:gap-8 sm:py-4"
                      style={{
                        transform: shown ? 'none' : 'translateY(60%)',
                        opacity: shown ? 1 : 0,
                        transition: `transform 0.9s cubic-bezier(0.16,1,0.3,1) ${150 + index * 55}ms, opacity 0.6s ease ${150 + index * 55}ms`,
                      }}
                    >
                      <span className="kicker w-8 shrink-0 tabular-nums opacity-70">
                        {sectionNumber(item.id)}
                      </span>
                      <span
                        className={cn(
                          'font-display text-[clamp(2.6rem,7.5vw,6.2rem)] leading-[0.95] tracking-[-0.02em] transition-transform duration-500 group-hover:translate-x-3',
                          current && 'italic',
                        )}
                      >
                        {t(item.label)}
                      </span>
                      <span className="ml-auto hidden max-w-[16rem] translate-x-4 text-right text-sm opacity-0 transition duration-500 group-hover:translate-x-0 group-hover:opacity-80 md:block">
                        {t(item.hint)}
                      </span>
                    </a>
                  </li>
                )
              })}
            </ol>
          </nav>

          <aside
            className="flex flex-col gap-8 text-sm"
            style={{
              opacity: shown ? 1 : 0,
              transition: `opacity 0.6s ease ${shown ? 450 : 0}ms`,
            }}
          >
            <div>
              <p className="kicker opacity-70">
                {t({ pt: 'Agora em Salvador', en: 'Now in Salvador' })}
              </p>
              <p className="mt-2 font-display text-5xl tabular-nums">{clock}</p>
              <p className="mt-1 opacity-80">{t(profile.availability)}</p>
            </div>

            <ul className="space-y-2">
              {[
                {
                  label: 'E-mail',
                  href: `mailto:${profile.contact.email}`,
                  value: profile.contact.email,
                },
                { label: 'GitHub', href: profile.links.github, value: 'github.com/luscacid' },
                { label: 'LinkedIn', href: profile.links.linkedin, value: 'in/lucas-cid' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noreferrer noopener' : undefined}
                    className="group flex items-center justify-between gap-3 border-b border-on-cobalt/25 pb-2"
                  >
                    <span className="kicker opacity-70">{link.label}</span>
                    <span className="link-draw truncate">{link.value}</span>
                    <ArrowUpRight size={14} className="shrink-0 opacity-70" />
                  </a>
                </li>
              ))}
            </ul>

            <Link
              to="/cv"
              onClick={onClose}
              className="flex items-center justify-between rounded-full bg-on-cobalt px-5 py-3 font-medium text-cobalt"
            >
              {t({ pt: 'Ver currículo', en: 'View resume' })}
              <ArrowUpRight size={16} />
            </Link>

            <div className="mt-auto flex flex-wrap items-center gap-3">
              <LocaleToggle />
              <ThemeToggle />
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
