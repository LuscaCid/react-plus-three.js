import { aiSection, techCategories } from '@/content/tech'
import type { TechItem } from '@/content/tech'
import { useT } from '@/app/providers/locale-context'
import { Reveal } from '@/components/ui/Reveal'
import { SectionMark } from '@/components/ui/SectionMark'
import { Emph } from '@/components/ui/Emph'
import { TechIcon } from '@/components/ui/TechIcon'
import { Glass } from '@/components/liquid/Glass'
import { Scene } from '@/components/liquid/Scene'

const allItems: TechItem[] = techCategories.flatMap((category) => category.items)

function MarqueeRow({ items, reverse = false }: { items: TechItem[]; reverse?: boolean }) {
  // Rendered twice so the -50% translate loops seamlessly.
  const doubled = [...items, ...items]
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
      <div
        className="marquee-track gap-3 py-2"
        style={reverse ? { animationDirection: 'reverse' } : undefined}
      >
        {doubled.map((item, index) => (
          <Glass
            as="span"
            key={`${item.label}-${index}`}
            shape="pill"
            refract={false}
            frost={6}
            className="inline-flex items-center gap-2.5 whitespace-nowrap px-5 py-2.5 font-display text-2xl text-ink sm:text-3xl [&>*]:relative [&>*]:z-[4]"
          >
            <TechIcon
              slug={item.slug}
              label={item.label}
              className="text-[1.1rem] text-brand-400"
            />
            <span>{item.label}</span>
          </Glass>
        ))}
      </div>
    </div>
  )
}

export function TechStack() {
  const t = useT()
  const half = Math.ceil(allItems.length / 2)

  return (
    <section
      id="stack"
      className="on-night seam-top relative isolate pb-24 pt-20 sm:pb-32 sm:pt-28"
    >
      <Scene
        className="z-[-1]"
        shapes={[
          { kind: 'orb', top: '14%', right: '8%', size: 'min(24vw,18rem)', speed: 50 },
          {
            kind: 'ribbon',
            top: '22%',
            left: '-14%',
            size: 'min(60vw,44rem)',
            rotate: 80,
            spin: 60,
            speed: 24,
          },
          {
            kind: 'hook',
            top: '52%',
            right: '-12%',
            size: 'min(52vw,40rem)',
            rotate: 140,
            spin: -50,
            speed: 36,
          },
          { kind: 'ring', bottom: '4%', left: '18%', size: 'min(22vw,16rem)', speed: 40 },
        ]}
      />
      <div className="section-shell relative">
        <SectionMark id="stack" />
        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <h2 className="display ink-blend text-[clamp(3rem,6.4vw,6rem)] lg:col-span-8">
            <Emph
              text={t({
                pt: 'As ferramentas que eu uso *de verdade*',
                en: 'The tools I *actually* use',
              })}
            />
          </h2>
          <p className="self-end text-pretty leading-relaxed text-ink-muted lg:col-span-4">
            {t({
              pt: 'Nada de lista decorativa: cada item aqui apareceu em produto entregue, em cliente atendido ou em sistema que eu mesmo mantenho no ar.',
              en: 'No decorative list: everything here has shown up in a shipped product, a client engagement, or a system I keep running myself.',
            })}
          </p>
        </div>
      </div>

      <div aria-hidden className="relative mt-16 space-y-3">
        <MarqueeRow items={allItems.slice(0, half)} />
        <MarqueeRow items={allItems.slice(half)} reverse />
      </div>

      <div className="section-shell relative">
        {/* AI first: it is what separates this profile from a generic one. */}
        <Reveal className="mt-24">
          <Glass
            radius={40}
            frost={16}
            className="grid gap-10 p-6 sm:p-10 lg:grid-cols-12 [&>*]:relative [&>*]:z-[4]"
          >
            <div className="lg:col-span-5">
              <p className="kicker text-brand-400">{t({ pt: 'Em destaque', en: 'Featured' })}</p>
              <h3 className="display mt-4 text-5xl sm:text-6xl">
                <Emph text={t(aiSection.title).replace(/^(\S+)/, '*$1*')} />
              </h3>
              <p className="mt-6 text-pretty leading-relaxed text-ink-muted">
                {t(aiSection.description)}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {aiSection.items.map((item) => (
                  <span key={item.label} className="chip bg-line/5">
                    <TechIcon slug={item.slug} label={item.label} className="text-[0.95rem]" />
                    {item.label}
                  </span>
                ))}
              </div>
            </div>

            <ol className="border-b border-line/15 lg:col-span-7">
              {aiSection.proofs.map((proof, index) => (
                <li
                  key={proof.id}
                  className="grid gap-3 border-t border-line/15 py-6 sm:grid-cols-[3.5rem_1fr]"
                >
                  <span className="kicker pt-1.5 text-brand-400">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h4 className="display text-3xl leading-tight">{t(proof.title)}</h4>
                    <p className="mt-3 text-pretty text-sm leading-relaxed text-ink-muted">
                      {t(proof.body)}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Glass>
        </Reveal>

        <ul className="mt-10 space-y-3">
          {techCategories.map((category, index) => (
            <Reveal as="li" key={category.id} delay={index * 50}>
              <Glass
                radius={28}
                frost={10}
                interactive
                className="group grid gap-5 p-6 sm:px-8 lg:grid-cols-12 lg:items-start [&>*]:relative [&>*]:z-[4]"
              >
                <span className="kicker text-ink-subtle lg:col-span-1">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="lg:col-span-4">
                  <h3 className="display text-4xl transition-transform duration-500 group-hover:translate-x-2 group-hover:italic">
                    {t(category.title)}
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted">{t(category.description)}</p>
                </div>
                <div className="flex flex-wrap gap-2 lg:col-span-7">
                  {category.items.map((item) => (
                    <span key={item.label} className="chip normal-case tracking-normal">
                      <TechIcon slug={item.slug} label={item.label} className="text-[0.95rem]" />
                      {item.label}
                    </span>
                  ))}
                </div>
              </Glass>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
