import { ArrowDown } from 'lucide-react'
import { profile } from '@/content/profile'
import { experiences } from '@/content/experience'
import { useT } from '@/app/providers/locale-context'
import { useClock } from '@/hooks/useClock'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { Emph } from '@/components/ui/Emph'
import { PillLink } from '@/components/ui/PillLink'
import { Glass } from '@/components/liquid/Glass'
import { Bubble } from '@/components/liquid/Bubble'
import { Scene } from '@/components/liquid/Scene'

const NAME_PARTS = ['Lucas', 'Cid']

/** Black room, white forms, loose droplets. The name is set huge behind the
 *  glass so every droplet that floats over it magnifies and splits it. The
 *  droplets follow the pointer at their own depth, drift on their own and can
 *  be grabbed and thrown around. */
export function Hero() {
  const t = useT()
  const clock = useClock()
  const ref = useScrollProgress<HTMLElement>({ mode: 'pass' })

  const onPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return
    const node = event.currentTarget
    const rect = node.getBoundingClientRect()
    node.style.setProperty('--mx-n', ((event.clientX - rect.left) / rect.width - 0.5).toFixed(3))
    node.style.setProperty('--my-n', ((event.clientY - rect.top) / rect.height - 0.5).toFixed(3))
  }

  return (
    <section
      ref={ref}
      onPointerMove={onPointerMove}
      className="on-night relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-24 sm:pt-28"
    >
      <Scene
        className="z-[-1]"
        shapes={[
          {
            kind: 'hook',
            top: '6%',
            right: '-6%',
            size: 'min(62vw,52rem)',
            rotate: -8,
            spin: 30,
            speed: 22,
          },
          {
            kind: 'arch',
            bottom: '-14%',
            left: '-10%',
            size: 'min(56vw,40rem)',
            rotate: 12,
            spin: -20,
            speed: 12,
          },
          { kind: 'orb', top: '14%', left: '38%', size: 'min(16vw,13rem)', speed: 40, wobble: 14 },
          {
            kind: 'ring',
            bottom: '8%',
            right: '26%',
            size: 'min(14vw,11rem)',
            rotate: 0,
            speed: 30,
            opacity: 0.9,
          },
        ]}
      />

      <div className="section-shell relative flex flex-1 flex-col">
        <Glass
          shape="pill"
          frost={8}
          className="kicker flex w-fit animate-fade-up flex-wrap items-center gap-x-5 gap-y-2 px-4 py-2.5 text-ink-muted [&>*]:relative [&>*]:z-[4]"
        >
          <span className="inline-flex items-center gap-2 text-ink">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cobalt opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-400" />
            </span>
            {t(profile.availability)}
          </span>
          <span>
            {t(profile.location)} · <span className="tabular-nums">{clock}</span>
          </span>
          <span className="hidden sm:inline">
            {t({ pt: 'Full stack desde 2023', en: 'Full stack since 2023' })}
          </span>
        </Glass>

        <h1 className="display ink-blend mt-8 text-[clamp(5rem,19vw,19rem)] leading-[0.82] sm:mt-10">
          <span className="sr-only">{profile.name}</span>
          <span aria-hidden className="flex flex-col">
            {NAME_PARTS.map((part, index) => (
              <span
                key={part}
                className={index === 1 ? 'rise-mask self-end pr-[4vw]' : 'rise-mask'}
              >
                <span
                  className={
                    index === 1 ? 'animate-rise-in italic text-brand-400' : 'animate-rise-in'
                  }
                  style={{ animationDelay: `${120 + index * 140}ms` }}
                >
                  {part}
                </span>
              </span>
            ))}
          </span>
        </h1>

        <div className="mt-auto grid gap-6 pb-6 pt-10 lg:grid-cols-12 lg:items-end lg:pb-8">
          <Glass
            radius={36}
            frost={16}
            className="animate-fade-up p-6 sm:p-8 lg:col-span-7 [&>*]:relative [&>*]:z-[4]"
            style={{ animationDelay: '380ms' }}
          >
            <p className="display text-balance text-[clamp(1.8rem,3.2vw,3rem)] leading-[1.04]">
              <Emph text={t(profile.headline)} />
            </p>
            <p className="mt-5 max-w-xl text-pretty leading-relaxed text-ink-muted">
              {t(profile.tagline)}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <PillLink href="#produtos">
                {t({ pt: 'Ver os produtos', en: 'See the products' })}
              </PillLink>
              <PillLink href="#contato" tone="glass">
                {t({ pt: 'Falar comigo', en: 'Get in touch' })}
              </PillLink>
            </div>
          </Glass>

          {/* Where the experience comes from, up front: the companies are the
              first credential a recruiter looks for. */}
          <Glass
            as="a"
            href="#experiencia"
            radius={36}
            frost={16}
            interactive
            className="group block animate-fade-up p-6 sm:p-7 lg:col-span-5 [&>*]:relative [&>*]:z-[4]"
            style={{ animationDelay: '480ms' }}
          >
            <p className="kicker flex items-center justify-between text-ink-subtle">
              {t({ pt: 'Onde eu trabalhei', en: 'Where I have worked' })}
              <span className="text-brand-400 transition-transform duration-500 group-hover:translate-x-1">
                →
              </span>
            </p>
            <ul className="mt-4 divide-y divide-line/10">
              {experiences.map((item) => (
                <li key={item.id} className="flex flex-col gap-1.5 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <span className="display flex flex-wrap items-center gap-x-3 gap-y-1 text-[clamp(1.7rem,2.6vw,2.4rem)] leading-none">
                    {item.company}
                    {item.current && (
                      <span className="kicker rounded-full bg-cobalt px-2 py-0.5 text-on-cobalt">
                        {t({ pt: 'Atual', en: 'Now' })}
                      </span>
                    )}
                  </span>
                  <span className="kicker shrink-0 text-ink-subtle">{t(item.period)}</span>
                </li>
              ))}
            </ul>
          </Glass>
        </div>

        <Glass
          shape="pill"
          frost={8}
          className="kicker mb-5 flex items-center justify-between gap-4 px-5 py-3 text-ink-subtle [&>*]:relative [&>*]:z-[4]"
        >
          <span className="inline-flex items-center gap-2">
            <ArrowDown size={13} className="animate-bounce" />
            {t({ pt: 'Role para ver o trabalho', en: 'Scroll to see the work' })}
          </span>
          <span className="hidden sm:inline">React · .NET · Angular · Python · SQL</span>
          <span>{profile.company}</span>
        </Glass>
      </div>

      {/* Droplets live above the type and the panels, so they bend both. */}
      <div className="pointer-events-none absolute inset-0 z-[2]">
        <Bubble
          size="clamp(9rem,30vw,30rem)"
          top="18%"
          left="8%"
          depth={1.4}
          drift={16}
          draggable
        />
        <Bubble
          size="clamp(6rem,17vw,17rem)"
          top="8%"
          right="20%"
          depth={0.9}
          drift={13}
          delay={-4}
          draggable
        />
        <Bubble
          size="clamp(4rem,10vw,10rem)"
          top="46%"
          right="8%"
          depth={2}
          drift={11}
          delay={-7}
          draggable
        />
        <Bubble
          size="clamp(3rem,6vw,6rem)"
          top="12%"
          left="34%"
          depth={0.6}
          drift={9}
          delay={-2}
          draggable
        />
        <Bubble
          size="clamp(5rem,12vw,12rem)"
          bottom="22%"
          left="42%"
          depth={1.1}
          drift={15}
          delay={-9}
          draggable
        />
        <Bubble
          size="clamp(2rem,3.5vw,3.5rem)"
          top="38%"
          left="56%"
          depth={2.4}
          drift={8}
          delay={-5}
          draggable
        />
      </div>
    </section>
  )
}
