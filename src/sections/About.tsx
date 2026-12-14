import { profile } from '@/content/profile'
import { education, languages } from '@/content/experience'
import { useT } from '@/app/providers/locale-context'
import { Reveal } from '@/components/ui/Reveal'
import { SectionMark } from '@/components/ui/SectionMark'
import { Emph } from '@/components/ui/Emph'

const stats = [
  { value: '4+', label: { pt: 'anos construindo software', en: 'years building software' } },
  { value: '2', label: { pt: 'SaaS próprios em produção', en: 'own SaaS in production' } },
  { value: '4', label: { pt: 'empresas e times', en: 'companies and teams' } },
]

export function About() {
  const t = useT()

  return (
    <section id="sobre" className="seam-top relative bg-bg py-24 sm:py-32">
      <div className="section-shell">
        <SectionMark id="sobre" />

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <h2 className="display text-[clamp(3rem,6.4vw,6rem)]">
                <Emph
                  text={t({
                    pt: 'Quem eu *sou* e como eu trabalho',
                    en: 'Who I *am* and how I work',
                  })}
                />
              </h2>
              <p className="mt-8 max-w-md text-pretty text-lg leading-relaxed text-ink-muted">
                {t(profile.summary)}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="space-y-6 text-pretty text-[1.05rem] leading-[1.75] text-ink-muted">
              {profile.about.map((paragraph, index) => (
                <Reveal key={index} delay={index * 60}>
                  <p
                    className={
                      index === 0
                        ? 'text-ink first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-[3.4em] first-letter:leading-[0.8] first-letter:text-brand-500'
                        : undefined
                    }
                  >
                    {t(paragraph)}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-16 grid grid-cols-3 border-y border-line/15">
              {stats.map((stat, index) => (
                <div
                  key={stat.value + index}
                  className={index > 0 ? 'border-l border-line/15 py-6 pl-4 sm:pl-6' : 'py-6 pr-4'}
                >
                  <p className="display text-[clamp(3rem,6vw,5rem)] text-brand-500">{stat.value}</p>
                  <p className="mt-2 text-sm leading-snug text-ink-muted">{t(stat.label)}</p>
                </div>
              ))}
            </Reveal>

            <div className="mt-16 grid gap-12 sm:grid-cols-2">
              <Reveal>
                <h3 className="kicker text-ink-subtle">{t({ pt: 'Formação', en: 'Education' })}</h3>
                <ul className="mt-5 divide-y divide-line/10 border-t border-line/15">
                  {education.map((item) => (
                    <li key={item.institution} className="py-4">
                      <p className="font-medium">{t(item.degree)}</p>
                      <p className="mt-1 text-sm text-ink-muted">
                        {item.institution} · {item.location}
                      </p>
                      <p className="kicker mt-2 text-ink-subtle">{t(item.period)}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={80}>
                <h3 className="kicker text-ink-subtle">{t({ pt: 'Idiomas', en: 'Languages' })}</h3>
                <ul className="mt-5 divide-y divide-line/10 border-t border-line/15">
                  {languages.map((item) => (
                    <li
                      key={item.name.en}
                      className="flex items-baseline justify-between gap-4 py-4"
                    >
                      <p className="display text-2xl">{t(item.name)}</p>
                      <p className="text-right text-sm text-ink-muted">{t(item.level)}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
