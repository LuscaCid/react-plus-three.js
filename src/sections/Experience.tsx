import { useState } from 'react'
import { Plus } from 'lucide-react'
import { experiences } from '@/content/experience'
import { useT } from '@/app/providers/locale-context'
import { Reveal } from '@/components/ui/Reveal'
import { SectionMark } from '@/components/ui/SectionMark'
import { Emph } from '@/components/ui/Emph'
import { Chip } from '@/components/ui/Chip'
import { cn } from '@/lib/cn'
import { Glass } from '@/components/liquid/Glass'
import { Scene } from '@/components/liquid/Scene'

/** Experience as an index of rows rather than a card timeline: period, role
 *  and company scan in one line each, and a row opens to show what was
 *  actually built there. The current job starts open. */
export function Experience() {
  const t = useT()
  const [open, setOpen] = useState<string | null>(
    () => experiences.find((item) => item.current)?.id ?? experiences[0]?.id ?? null,
  )

  return (
    <section id="experiencia" className="seam-top relative isolate bg-bg py-24 sm:py-32">
      <Scene
        className="z-[-1]"
        shapes={[
          {
            kind: 'ribbon',
            top: '6%',
            right: '-14%',
            size: 'min(58vw,44rem)',
            rotate: -20,
            spin: 50,
            speed: 30,
          },
          { kind: 'orb', top: '48%', left: '-4%', size: 'min(20vw,15rem)', speed: 60 },
          {
            kind: 'arch',
            bottom: '-8%',
            left: '30%',
            size: 'min(44vw,32rem)',
            rotate: 180,
            spin: -30,
            speed: 20,
          },
        ]}
      />
      <div className="section-shell relative">
        <SectionMark id="experiencia" />

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <h2 className="display ink-blend text-[clamp(3rem,6.4vw,6rem)] lg:col-span-8">
            <Emph
              text={t({
                pt: 'Onde eu trabalhei e o que *construí* lá',
                en: 'Where I worked and what I *built* there',
              })}
            />
          </h2>
        </div>

        <ol className="mt-16 space-y-3">
          {experiences.map((item, index) => {
            const isOpen = open === item.id
            const panelId = `exp-${item.id}`
            return (
              <Reveal as="li" key={item.id} delay={index * 50}>
                <Glass
                  radius={32}
                  frost={12}
                  className={cn(
                    'px-5 transition-shadow sm:px-8 [&>*]:relative [&>*]:z-[4]',
                    isOpen && 'lg-open',
                  )}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : item.id)}
                      className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-2 py-6 text-left sm:gap-x-6 md:grid-cols-[auto_1fr_13rem_auto]"
                    >
                      {/* The company leads: a monogram droplet and its name
                          set as the headline, the role underneath. */}
                      <span
                        aria-hidden
                        className={cn(
                          'grid h-14 w-14 place-items-center rounded-2xl font-display text-2xl italic transition-all duration-500 sm:h-16 sm:w-16 sm:text-3xl',
                          item.current || isOpen
                            ? 'bg-cobalt text-on-cobalt shadow-[inset_0_1px_1px_rgb(255_255_255/0.55),0_12px_28px_-10px_rgb(var(--cobalt)/0.9)]'
                            : 'bg-line/[0.07] text-ink shadow-[inset_0_1px_0_rgb(255_255_255/0.25)] group-hover:bg-cobalt group-hover:text-on-cobalt',
                        )}
                      >
                        {item.company.charAt(0)}
                      </span>
                      <span className="min-w-0">
                        <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span
                            className={cn(
                              'display text-[clamp(2.2rem,4.6vw,4.2rem)] leading-[0.95] transition-all duration-500 group-hover:translate-x-1',
                              isOpen && 'italic text-brand-500',
                            )}
                          >
                            {item.company}
                          </span>
                          {item.current && (
                            <span className="kicker rounded-full bg-cobalt px-2.5 py-1 text-on-cobalt shadow-[inset_0_1px_1px_rgb(255_255_255/0.5)]">
                              {t({ pt: 'Atual', en: 'Now' })}
                            </span>
                          )}
                        </span>
                        <span className="mt-2 block text-base text-ink-muted sm:text-lg">
                          {t(item.role)}
                        </span>
                      </span>
                      <span className="kicker col-span-3 text-ink-subtle md:col-span-1 md:text-right">
                        {t(item.period)}
                      </span>
                      <span
                        className={cn(
                          'col-start-3 row-start-1 grid h-11 w-11 place-items-center rounded-full border border-line/20 transition-all duration-500 md:col-start-4',
                          isOpen
                            ? 'rotate-45 border-cobalt bg-cobalt text-on-cobalt shadow-[inset_0_1px_1px_rgb(255_255_255/0.5),0_8px_20px_-8px_rgb(var(--cobalt)/0.9)]'
                            : 'group-hover:border-cobalt group-hover:text-brand-500',
                        )}
                      >
                        <Plus size={18} />
                      </span>
                    </button>
                  </h3>

                  {/* Animate height through the grid-rows 0fr -> 1fr trick. */}
                  <div
                    id={panelId}
                    role="region"
                    aria-label={`${t(item.role)} — ${item.company}`}
                    className={cn(
                      'grid transition-[grid-template-rows] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                    )}
                  >
                    <div className="overflow-hidden" {...(isOpen ? {} : { inert: '' })}>
                      <div className="grid gap-4 pb-10 sm:pl-[5.5rem]">
                        <p className="kicker text-ink-subtle">{item.location}</p>
                        <div className="grid gap-8 xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] xl:gap-16">
                          <div>
                            <p className="text-pretty text-lg leading-relaxed text-ink xl:text-xl">
                              {t(item.summary)}
                            </p>
                            <div className="mt-7 flex flex-wrap gap-2">
                              {item.tech.map((tech) => (
                                <Chip key={tech.label} label={tech.label} slug={tech.slug} />
                              ))}
                            </div>
                          </div>
                          <ul className="grid gap-x-10 gap-y-4 md:grid-cols-2">
                            {item.highlights.map((highlight, i) => (
                              <li
                                key={i}
                                className="flex gap-4 text-pretty leading-relaxed text-ink-muted"
                              >
                                <span className="kicker mt-1 shrink-0 text-brand-500">
                                  {String(i + 1).padStart(2, '0')}
                                </span>
                                {t(highlight)}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </Glass>
              </Reveal>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
