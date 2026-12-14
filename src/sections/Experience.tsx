import { useState } from 'react'
import { Plus } from 'lucide-react'
import { experiences } from '@/content/experience'
import { useT } from '@/app/providers/locale-context'
import { Reveal } from '@/components/ui/Reveal'
import { SectionMark } from '@/components/ui/SectionMark'
import { Emph } from '@/components/ui/Emph'
import { Chip } from '@/components/ui/Chip'
import { cn } from '@/lib/cn'

/** Experience as an index of rows rather than a card timeline: period, role
 *  and company scan in one line each, and a row opens to show what was
 *  actually built there. The current job starts open. */
export function Experience() {
  const t = useT()
  const [open, setOpen] = useState<string | null>(
    () => experiences.find((item) => item.current)?.id ?? experiences[0]?.id ?? null,
  )

  return (
    <section id="experiencia" className="seam-top relative bg-bg py-24 sm:py-32">
      <div className="section-shell">
        <SectionMark id="experiencia" />

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <h2 className="display text-[clamp(3rem,6.4vw,6rem)] lg:col-span-8">
            <Emph
              text={t({
                pt: 'Onde eu trabalhei e o que *construí* lá',
                en: 'Where I worked and what I *built* there',
              })}
            />
          </h2>
        </div>

        <ol className="mt-16 border-t border-line/20">
          {experiences.map((item, index) => {
            const isOpen = open === item.id
            const panelId = `exp-${item.id}`
            return (
              <Reveal as="li" key={item.id} delay={index * 50} className="border-b border-line/20">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : item.id)}
                    className="group grid w-full grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 py-7 text-left md:grid-cols-[10rem_1fr_14rem_auto]"
                  >
                    <span className="kicker order-2 col-span-2 text-ink-subtle md:order-none md:col-span-1">
                      {t(item.period)}
                    </span>
                    <span
                      className={cn(
                        'display text-[clamp(1.9rem,3.4vw,3rem)] transition-all duration-500 group-hover:translate-x-2',
                        isOpen && 'italic text-brand-500',
                      )}
                    >
                      {t(item.role)}
                    </span>
                    <span className="hidden text-sm text-ink-muted md:block">
                      {item.company}
                      {item.current && (
                        <span className="kicker ml-2 rounded-full bg-cobalt px-2 py-0.5 text-on-cobalt">
                          {t({ pt: 'Atual', en: 'Now' })}
                        </span>
                      )}
                    </span>
                    <span
                      className={cn(
                        'grid h-11 w-11 place-items-center rounded-full border border-line/20 transition-all duration-500',
                        isOpen
                          ? 'rotate-45 border-cobalt bg-cobalt text-on-cobalt'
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
                    <div className="grid gap-8 pb-10 md:grid-cols-[10rem_1fr] md:gap-x-6">
                      <p className="text-sm text-ink-muted md:pt-1">
                        <span className="font-medium text-ink md:hidden">{item.company} · </span>
                        {item.location}
                      </p>
                      <div className="max-w-3xl">
                        <p className="text-pretty text-lg leading-relaxed text-ink">
                          {t(item.summary)}
                        </p>
                        <ul className="mt-6 space-y-3">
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
                        <div className="mt-7 flex flex-wrap gap-2">
                          {item.tech.map((tech) => (
                            <Chip key={tech.label} label={tech.label} slug={tech.slug} />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
