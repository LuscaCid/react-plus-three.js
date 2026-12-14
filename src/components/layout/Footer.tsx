import { ArrowUp } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { navItems, profile, sectionNumber } from '@/content/profile'
import { useT } from '@/app/providers/locale-context'
import { useClock } from '@/hooks/useClock'
import { scrollToHash } from '@/lib/smooth-scroll'

const year = new Date().getFullYear()

/** Night band that closes the page: a short index, the channels, the local
 *  time, and the LUCIDEV wordmark set edge to edge as the signature. */
export function Footer() {
  const t = useT()
  const clock = useClock()
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  const links = [
    { href: profile.links.github, label: 'GitHub' },
    { href: profile.links.linkedin, label: 'LinkedIn' },
    { href: `mailto:${profile.contact.email}`, label: 'E-mail' },
    { href: profile.contact.whatsapp, label: 'WhatsApp' },
  ]

  const toTop = () => {
    if (!scrollToHash('#conteudo')) window.scrollTo({ top: 0 })
  }

  return (
    <footer className="on-night seam-top relative pt-20 print:hidden">
      <div className="section-shell">
        <div className="grid gap-12 border-b border-line/15 pb-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="display text-4xl sm:text-5xl">
              {profile.name}
              <span className="mt-1 block italic text-brand-400">{t(profile.role)}</span>
            </p>
            <p className="mt-5 text-sm text-ink-muted">
              {t(profile.location)} · <span className="tabular-nums">{clock}</span>
            </p>
          </div>

          <nav aria-label={t({ pt: 'Rodapé', en: 'Footer' })} className="lg:col-span-3">
            <p className="kicker text-ink-subtle">{t({ pt: 'Índice', en: 'Index' })}</p>
            <ul className="mt-4 space-y-2">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={isHome ? item.href : `/${item.href}`}
                    className="group flex items-baseline gap-3 text-sm"
                  >
                    <span className="kicker text-ink-subtle">{sectionNumber(item.id)}</span>
                    <span className="link-draw">{t(item.label)}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <p className="kicker text-ink-subtle">{t({ pt: 'Canais', en: 'Channels' })}</p>
            <ul className="mt-4 space-y-2">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noreferrer noopener' : undefined}
                    className="link-draw text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={toTop}
              className="kicker mt-8 inline-flex items-center gap-3 rounded-full border border-line/20 py-1.5 pl-4 pr-1.5 transition hover:border-brand-400"
            >
              {t({ pt: 'Voltar ao topo', en: 'Back to top' })}
              <span className="grid h-8 w-8 place-items-center rounded-full bg-cobalt text-on-cobalt">
                <ArrowUp size={14} />
              </span>
            </button>
          </div>
        </div>

        <div className="kicker flex flex-wrap items-center justify-between gap-3 py-6 text-ink-subtle">
          <span>
            © {year} {profile.name}
          </span>
          <span>React · TypeScript · Vite · Tailwind · Lenis</span>
        </div>
      </div>

      {/* Maker's mark, sized to the viewport width so it always spans it. */}
      <div aria-hidden className="overflow-hidden">
        <p className="display select-none whitespace-nowrap text-center text-[21.5vw] leading-[0.78] tracking-[-0.04em] text-brand-500">
          Luci<em>dev</em>
        </p>
      </div>
      <p className="sr-only">{profile.company}</p>
    </footer>
  )
}
