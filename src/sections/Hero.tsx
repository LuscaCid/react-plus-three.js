import { ArrowDown } from 'lucide-react'
import { profile } from '@/content/profile'
import { useT } from '@/app/providers/locale-context'
import { useClock } from '@/hooks/useClock'
import { Emph } from '@/components/ui/Emph'
import { PillLink } from '@/components/ui/PillLink'

const NAME_PARTS = ['Lucas', 'Cid']

export function Hero() {
  const t = useT()
  const clock = useClock()

  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden pt-28 sm:pt-32">
      <div className="section-shell flex flex-1 flex-col">
        {/* Status line: the facts a recruiter scans first, set as a ticket. */}
        <div className="kicker flex animate-fade-up flex-wrap items-center gap-x-6 gap-y-2 text-ink-muted">
          <span className="inline-flex items-center gap-2 text-ink">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cobalt opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cobalt" />
            </span>
            {t(profile.availability)}
          </span>
          <span>
            {t(profile.location)} · <span className="tabular-nums">{clock}</span>
          </span>
          <span>{t({ pt: 'Full stack desde 2023', en: 'Full stack since 2023' })}</span>
        </div>

        <h1 className="display mt-10 text-[clamp(4.6rem,17vw,16rem)] sm:mt-12">
          <span className="sr-only">{profile.name}</span>
          <span aria-hidden className="flex flex-wrap items-end gap-x-[0.18em]">
            {NAME_PARTS.map((part, index) => (
              <span key={part} className="rise-mask">
                <span
                  className={
                    index === 1 ? 'animate-rise-in italic text-brand-500' : 'animate-rise-in'
                  }
                  style={{ animationDelay: `${120 + index * 140}ms` }}
                >
                  {part}
                </span>
              </span>
            ))}
            <span
              className="mb-[0.16em] ml-2 hidden h-[0.12em] w-[0.12em] animate-fade-up rounded-full bg-cobalt sm:block"
              style={{ animationDelay: '600ms' }}
            />
          </span>
        </h1>

        <div className="mt-auto grid gap-10 pb-10 pt-12 lg:grid-cols-12 lg:items-end lg:gap-6 lg:pb-14">
          <p
            className="display animate-fade-up text-balance text-[clamp(1.9rem,3.6vw,3.25rem)] leading-[1.04] lg:col-span-6"
            style={{ animationDelay: '380ms' }}
          >
            <Emph text={t(profile.headline)} />
          </p>

          <div
            className="animate-fade-up lg:col-span-5 lg:col-start-8"
            style={{ animationDelay: '480ms' }}
          >
            <p className="text-pretty leading-relaxed text-ink-muted">{t(profile.tagline)}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <PillLink href="#produtos">
                {t({ pt: 'Ver os produtos', en: 'See the products' })}
              </PillLink>
              <PillLink href="#contato" tone="outline">
                {t({ pt: 'Falar comigo', en: 'Get in touch' })}
              </PillLink>
            </div>
          </div>
        </div>

        <div className="kicker flex items-center justify-between border-t border-line/15 py-4 text-ink-subtle">
          <span className="inline-flex items-center gap-2">
            <ArrowDown size={13} className="animate-bounce" />
            {t({ pt: 'Role para ver o trabalho', en: 'Scroll to see the work' })}
          </span>
          <span className="hidden sm:inline">React · .NET · Angular · Python · SQL</span>
          <span>{profile.company}</span>
        </div>
      </div>
    </section>
  )
}
