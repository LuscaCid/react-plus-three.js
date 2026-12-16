import { profile } from '@/content/profile'
import { education, languages } from '@/content/experience'
import { useT } from '@/app/providers/locale-context'
import { Reveal } from '@/components/ui/Reveal'
import { SectionMark } from '@/components/ui/SectionMark'
import { Emph } from '@/components/ui/Emph'
import { Glass } from '@/components/liquid/Glass'
import { Scene } from '@/components/liquid/Scene'

const stats = [
  { value: '4+', label: { pt: 'anos construindo software', en: 'years building software' } },
  { value: '2', label: { pt: 'SaaS próprios em produção', en: 'own SaaS in production' } },
  { value: '4', label: { pt: 'empresas e times', en: 'companies and teams' } },
]

export function About() {
  const t = useT()

  return (
    <section id="sobre" className="seam-top relative isolate bg-bg py-24 sm:py-32">
      <Scene
        className="z-[-1]"
        shapes={[
          {
            kind: 'arch',
            top: '10%',
            left: '-12%',
            size: 'min(46vw,34rem)',
            rotate: -30,
            spin: 40,
            speed: 40,
          },
          { kind: 'orb', top: '42%', left: '30%', size: 'min(18vw,14rem)', speed: 70 },
          {
            kind: 'ribbon',
            bottom: '-6%',
            right: '-10%',
            size: 'min(50vw,38rem)',
            rotate: -12,
            spin: -40,
            speed: 30,
          },
          { kind: 'ring', top: '4%', right: '6%', size: 'min(16vw,12rem)', speed: 60 },
        ]}
      />
      <div className="section-shell relative">
        <SectionMark id="sobre" />

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div>
              <h2 className="display ink-blend text-[clamp(3rem,6.4vw,6rem)]">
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
            <Glass
              radius={36}
              frost={18}
              className="space-y-6 text-pretty p-6 text-[1.05rem] leading-[1.75] text-ink-muted sm:p-10 [&>*]:relative [&>*]:z-[4]"
            >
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
            </Glass>

            <Reveal className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
              {stats.map((stat, index) => (
                <Glass
                  key={stat.value + index}
                  radius={28}
                  frost={10}
                  interactive
                  className="px-4 py-6 sm:px-6 [&>*]:relative [&>*]:z-[4]"
                >
                  <p className="display text-[clamp(3rem,6vw,5rem)] text-brand-500">{stat.value}</p>
                  <p className="mt-2 text-sm leading-snug text-ink-muted">{t(stat.label)}</p>
                </Glass>
              ))}
            </Reveal>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <Reveal>
                <Glass
                  radius={32}
                  frost={14}
                  className="h-full p-6 sm:p-8 [&>*]:relative [&>*]:z-[4]"
                >
                  <h3 className="kicker text-ink-subtle">
                    {t({ pt: 'Formação', en: 'Education' })}
                  </h3>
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
                </Glass>
              </Reveal>

              <Reveal delay={80}>
                <Glass
                  radius={32}
                  frost={14}
                  className="h-full p-6 sm:p-8 [&>*]:relative [&>*]:z-[4]"
                >
                  <h3 className="kicker text-ink-subtle">
                    {t({ pt: 'Idiomas', en: 'Languages' })}
                  </h3>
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
                </Glass>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
