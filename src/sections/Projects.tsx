import { ArrowUpRight, Lock } from 'lucide-react'
import { projects } from '@/content/projects'
import { useT } from '@/app/providers/locale-context'
import { Reveal } from '@/components/ui/Reveal'
import { SectionMark } from '@/components/ui/SectionMark'
import { Emph } from '@/components/ui/Emph'
import { TechIcon } from '@/components/ui/TechIcon'
import { Glass } from '@/components/liquid/Glass'
import { Scene } from '@/components/liquid/Scene'

/** Client work as a stack of glass rows. Each one fills with cobalt from the
 *  left on hover; rows with a live link open it, the private ones say why. */
export function Projects() {
  const t = useT()

  return (
    <section id="projetos" className="seam-top relative isolate bg-paper-2 py-24 sm:py-32">
      <Scene
        className="z-[-1]"
        shapes={[
          {
            kind: 'blob',
            top: '20%',
            right: '-10%',
            size: 'min(40vw,30rem)',
            speed: 40,
            wobble: 20,
          },
          { kind: 'orb', top: '60%', left: '4%', size: 'min(18vw,13rem)', speed: 50 },
          {
            kind: 'ribbon',
            bottom: '-12%',
            left: '24%',
            size: 'min(50vw,38rem)',
            rotate: 100,
            spin: 60,
            speed: 30,
          },
        ]}
      />
      <div className="section-shell relative">
        <SectionMark id="projetos" />

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <h2 className="display ink-blend text-[clamp(3rem,6.4vw,6rem)] lg:col-span-8">
            <Emph
              text={t({
                pt: 'Outros sistemas que passaram pelas *minhas mãos*',
                en: 'Other systems that went through *my hands*',
              })}
            />
          </h2>
          <p className="self-end text-pretty leading-relaxed text-ink-muted lg:col-span-4">
            {t({
              pt: 'Trabalhos do período na Wi5 Tecnologia, entre portais públicos, ferramentas internas e dashboards.',
              en: 'Work from my time at Wi5 Tecnologia, across public portals, internal tooling and dashboards.',
            })}
          </p>
        </div>

        <ol className="mt-16 space-y-3">
          {projects.map((project, index) => {
            const content = (
              <>
                {/* Cobalt fill that sweeps in from the left. */}
                <span
                  aria-hidden
                  className="absolute inset-0 origin-left scale-x-0 bg-cobalt/85 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-x-100"
                />
                <span className="relative z-[4] grid gap-4 px-5 py-7 transition-colors duration-500 group-hover:text-on-cobalt sm:px-4 lg:grid-cols-12 lg:items-start">
                  <span className="kicker pt-2 opacity-60 lg:col-span-1">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="lg:col-span-4">
                    <span className="display block text-[clamp(2rem,3.4vw,3rem)] leading-none transition-transform duration-500 group-hover:translate-x-2">
                      {project.name}
                    </span>
                    <span className="kicker mt-3 block opacity-60">{t(project.context)}</span>
                  </span>
                  <span className="text-pretty text-sm leading-relaxed opacity-80 lg:col-span-5">
                    {t(project.description)}
                    <span className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech.label}
                          className="inline-flex items-center gap-1.5 font-mono text-[0.7rem]"
                        >
                          <TechIcon
                            slug={tech.slug}
                            label={tech.label}
                            className="text-[0.85rem]"
                          />
                          {tech.label}
                        </span>
                      ))}
                    </span>
                  </span>
                  <span className="flex items-start justify-start lg:col-span-2 lg:justify-end">
                    {project.link ? (
                      <span className="kicker inline-flex items-center gap-2 py-2">
                        {t(project.link.label)}
                        <span className="grid h-10 w-10 place-items-center rounded-full bg-cobalt text-on-cobalt transition-all duration-500 group-hover:rotate-45 group-hover:bg-on-cobalt group-hover:text-cobalt">
                          <ArrowUpRight size={16} />
                        </span>
                      </span>
                    ) : (
                      project.note && (
                        <span className="kicker inline-flex items-center gap-2 py-2 opacity-60">
                          <Lock size={13} />
                          {t(project.note)}
                        </span>
                      )
                    )}
                  </span>
                </span>
              </>
            )

            return (
              <Reveal as="li" key={project.id} delay={index * 50}>
                {project.link ? (
                  <Glass
                    as="a"
                    href={project.link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`${project.name} — ${t(project.link.label)}`}
                    radius={30}
                    frost={12}
                    interactive
                    className="group block overflow-hidden"
                  >
                    {content}
                  </Glass>
                ) : (
                  <Glass radius={30} frost={12} className="group overflow-hidden">
                    {content}
                  </Glass>
                )}
              </Reveal>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
