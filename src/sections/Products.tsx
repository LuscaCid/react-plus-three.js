import { useCallback, useState } from 'react'
import type { CSSProperties } from 'react'
import { Network } from 'lucide-react'
import { products, pluneFlowExample } from '@/content/products'
import type { Product, ProductScreenshot } from '@/content/products'
import { useT } from '@/app/providers/locale-context'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { Reveal } from '@/components/ui/Reveal'
import { SectionMark } from '@/components/ui/SectionMark'
import { Emph } from '@/components/ui/Emph'
import { Chip } from '@/components/ui/Chip'
import { PillLink } from '@/components/ui/PillLink'
import { Screenshot } from '@/components/ui/Screenshot'
import { Lightbox } from '@/components/ui/Lightbox'
import { ArchitectureDiagram } from '@/components/arch/ArchitectureDiagram'
import { cn } from '@/lib/cn'
import { Glass } from '@/components/liquid/Glass'
import { Scene } from '@/components/liquid/Scene'

const pad = (value: number) => String(value).padStart(2, '0')

/** The captures of one product as a deck: each one sticks a little lower than
 *  the previous and slides over it, the covered ones settle back. A sticky
 *  side column counts along and names the screen in view. */
function PrintDeck({
  product,
  onZoom,
}: {
  product: Product
  onZoom: (shot: ProductScreenshot) => void
}) {
  const t = useT()
  const shots = product.screenshots
  const count = Math.max(shots.length, 1)
  const [active, setActive] = useState(0)
  const ref = useScrollProgress<HTMLDivElement>({
    mode: 'pin',
    onProgress: (p) => setActive(Math.min(count - 1, Math.floor(p * count * 0.999))),
  })

  return (
    <div
      ref={ref}
      className="relative grid gap-10 lg:grid-cols-12"
      style={{ '--n': count } as CSSProperties}
    >
      <div className="lg:col-span-4">
        <Glass
          radius={32}
          frost={16}
          className="p-6 sm:p-8 lg:sticky lg:top-28 [&>*]:relative [&>*]:z-[4]"
        >
          <p className="kicker text-ink-subtle">{t({ pt: 'Telas reais', en: 'Real screens' })}</p>
          <p className="display mt-3 text-7xl tabular-nums">
            <span className="text-brand-500">{pad(active + 1)}</span>
            <span className="text-ink-subtle/50"> / {pad(shots.length)}</span>
          </p>
          <ol className="mt-8 space-y-4 border-l border-line/15">
            {shots.map((shot, index) => (
              <li
                key={shot.src}
                className={cn(
                  '-ml-px border-l-2 pl-5 transition-colors duration-500',
                  index === active
                    ? 'border-cobalt text-ink'
                    : 'border-transparent text-ink-subtle',
                )}
              >
                <p className="kicker">{t(shot.label)}</p>
                <p
                  className={cn(
                    'mt-2 text-sm leading-relaxed transition-[opacity] duration-500',
                    index === active ? 'opacity-100' : 'opacity-50',
                  )}
                >
                  {t(shot.alt)}
                </p>
              </li>
            ))}
          </ol>
          <p className="kicker mt-8 hidden text-ink-subtle lg:block">
            {t({ pt: 'Clique na tela para ampliar', en: 'Click a screen to enlarge' })}
          </p>
        </Glass>
      </div>

      <div className="space-y-8 lg:col-span-8 lg:space-y-[22vh] lg:pb-[8vh]">
        {(shots.length > 0 ? shots : [undefined]).map((shot, index) => (
          <div
            key={shot?.src ?? index}
            className="lg:sticky"
            style={
              {
                top: `calc(7rem + ${index * 1.75}rem)`,
                // How much the next card has slid over this one, 0..1.
                '--c': `clamp(0, var(--p, 0) * var(--n) - ${index} - 0.35, 1)`,
              } as CSSProperties
            }
          >
            <div className="origin-top lg:[transform:scale(calc(1_-_var(--c)*0.06))]">
              <Screenshot
                shot={shot}
                ratio={product.screenshotRatio}
                fallbackLabel={product.domain}
                onZoom={shot ? () => onZoom(shot) : undefined}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ProductChapter({
  product,
  index,
  onZoom,
}: {
  product: Product
  index: number
  onZoom: (shot: ProductScreenshot) => void
}) {
  const t = useT()

  return (
    <article className="pt-4">
      <Reveal as="header" className="grid gap-8 lg:grid-cols-12">
        <span
          aria-hidden
          className="display text-[clamp(6rem,13vw,11rem)] text-transparent [-webkit-text-stroke:1.5px_rgb(var(--brand-500))] lg:col-span-3"
        >
          {pad(index + 1)}
        </span>
        <div className="lg:col-span-9">
          <div className="flex flex-wrap items-center gap-3">
            <span className="kicker inline-flex items-center gap-2 rounded-full bg-success/10 px-3 py-1.5 text-success">
              <span className="h-1.5 w-1.5 rounded-full bg-success" />
              {t(product.status)}
            </span>
            <span className="kicker text-ink-subtle">SaaS · multi-tenant</span>
          </div>
          <h3 className="display ink-blend mt-5 text-[clamp(3.6rem,8vw,7.5rem)]">{product.name}</h3>
          <p className="display mt-3 max-w-3xl text-balance text-[clamp(1.6rem,2.6vw,2.3rem)] italic leading-tight text-ink-muted">
            {t(product.tagline)}
          </p>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <p className="max-w-2xl text-pretty leading-relaxed text-ink-muted">
              {t(product.description)}
            </p>
            <PillLink href={product.href} target="_blank" rel="noreferrer noopener" tone="ink">
              {product.domain}
            </PillLink>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {product.tech.map((tech) => (
              <Chip key={tech.label} label={tech.label} slug={tech.slug} />
            ))}
          </div>
        </div>
      </Reveal>

      <div className="mt-16 sm:mt-24">
        <PrintDeck product={product} onZoom={onZoom} />
      </div>

      <ol className="mt-20 grid gap-4 md:grid-cols-2">
        {product.features.map((feature, featureIndex) => (
          <Reveal as="li" key={feature.title.en} delay={(featureIndex % 2) * 70}>
            <Glass
              radius={30}
              frost={12}
              interactive
              refract={featureIndex < 4}
              className="h-full p-6 sm:p-8 [&>*]:relative [&>*]:z-[4]"
            >
              <div className="flex items-baseline gap-4">
                <span className="kicker text-brand-500">{pad(featureIndex + 1)}</span>
                <h4 className="display text-3xl leading-tight">{t(feature.title)}</h4>
              </div>
              <p className="mt-4 text-pretty leading-relaxed text-ink-muted">{t(feature.body)}</p>
              {feature.chips && (
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {feature.chips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-md bg-line/[0.07] px-2 py-1 font-mono text-[0.68rem] text-ink-muted"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              )}
            </Glass>
          </Reveal>
        ))}
      </ol>

      <Glass radius={40} frost={20} className="mt-10 p-4 sm:p-8 lg:p-10 [&>*]:relative [&>*]:z-[4]">
        {product.id === 'plune' && (
          <div className="mb-14">
            <h4 className="kicker flex items-center gap-2 text-ink-subtle">
              <Network size={14} className="text-brand-500" />
              {t({ pt: 'Como um fluxo se parece', en: 'What a flow looks like' })}
            </h4>
            <div className="mt-5">
              <ArchitectureDiagram spec={pluneFlowExample} showViews={false} />
            </div>
          </div>
        )}

        <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
          <h4 className="display text-4xl sm:text-5xl lg:col-span-6">
            <Emph
              text={t({ pt: 'A *arquitetura*, por dentro', en: 'The *architecture*, inside' })}
            />
          </h4>
          <p className="text-pretty text-sm leading-relaxed text-ink-muted lg:col-span-6">
            {t({
              pt: 'Escolha uma visão e clique nos blocos. O diagrama não inventa camadas: o que não está aqui, não existe no sistema.',
              en: 'Pick a view and click the blocks. The diagram invents nothing: whatever is missing here does not exist in the system.',
            })}
          </p>
        </div>
        <div className="mt-8">
          <ArchitectureDiagram spec={product.architecture} />
        </div>
      </Glass>
    </article>
  )
}

export function Products() {
  const t = useT()
  const [zoomed, setZoomed] = useState<ProductScreenshot | null>(null)
  const closeZoom = useCallback(() => setZoomed(null), [])

  return (
    <section id="produtos" className="relative isolate bg-bg py-24 sm:py-32">
      <Scene
        className="z-[-1]"
        shapes={[
          { kind: 'orb', top: '3%', right: '4%', size: 'min(20vw,15rem)', speed: 30 },
          {
            kind: 'hook',
            top: '16%',
            left: '-16%',
            size: 'min(56vw,44rem)',
            rotate: 30,
            spin: 120,
            speed: 60,
          },
          {
            kind: 'ribbon',
            top: '38%',
            right: '-14%',
            size: 'min(56vw,44rem)',
            rotate: 60,
            spin: -120,
            speed: 70,
          },
          { kind: 'ring', top: '58%', left: '-6%', size: 'min(26vw,20rem)', spin: 0, speed: 50 },
          {
            kind: 'arch',
            top: '78%',
            right: '-8%',
            size: 'min(50vw,38rem)',
            rotate: -40,
            spin: 80,
            speed: 40,
          },
          { kind: 'orb', bottom: '3%', left: '10%', size: 'min(18vw,14rem)', speed: 30 },
        ]}
      />
      <div className="section-shell relative">
        <SectionMark id="produtos" />

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <h2 className="display ink-blend text-[clamp(3rem,6.4vw,6rem)] lg:col-span-8">
            <Emph
              text={t({
                pt: 'Dois SaaS que eu construí e *mantenho no ar*',
                en: 'Two SaaS products I built and *keep running*',
              })}
            />
          </h2>
          <p className="self-end text-pretty leading-relaxed text-ink-muted lg:col-span-4">
            {t({
              pt: 'Não são protótipos. Os dois têm assinantes, domínio próprio, isolamento por tenant e deploy que eu mesmo opero. Os diagramas descrevem os sistemas como eles são hoje, no código.',
              en: 'These are not prototypes. Both have subscribers, their own domain, tenant isolation and a deployment I operate myself. The diagrams describe the systems as they actually are in the code today.',
            })}
          </p>
        </div>

        <div className="mt-20 space-y-28 sm:space-y-36">
          {products.map((product, index) => (
            <ProductChapter key={product.id} product={product} index={index} onZoom={setZoomed} />
          ))}
        </div>

        <Reveal className="mt-28">
          <Glass
            tint="cobalt"
            radius={40}
            frost={14}
            className="on-cobalt-text grid gap-8 px-6 py-12 sm:px-12 sm:py-16 lg:grid-cols-12 [&>*]:relative [&>*]:z-[4]"
          >
            <p className="kicker opacity-80 lg:col-span-3">
              {t({ pt: 'O detalhe que amarra os dois', en: 'The detail that ties both' })}
            </p>
            <div className="lg:col-span-9">
              <p className="display text-balance text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.05]">
                {t({
                  pt: 'Os dois rodam na mesma VM, na mesma porta 443, sem um responder pelo domínio do outro.',
                  en: 'Both run on the same VM, on the same port 443, without one answering for the other’s domain.',
                })}
              </p>
              <p className="mt-6 max-w-3xl text-pretty leading-relaxed text-ink-muted">
                {t({
                  pt: 'Cada cliente tem seu subdomínio, então os dois aceitam qualquer Host de propósito. A solução foi um proxy de borda em Nginx fazendo roteamento layer 4 por SNI: ele lê o nome do servidor no ClientHello e encaminha o TCP bruto para o container certo, sem terminar TLS e sem guardar chave nenhuma.',
                  en: 'Every customer gets a subdomain, so both accept any Host by design. The fix was an Nginx edge proxy doing layer-4 SNI routing: it reads the server name from the ClientHello and forwards raw TCP to the right container, never terminating TLS and holding no private key.',
                })}
              </p>
            </div>
          </Glass>
        </Reveal>
      </div>

      <Lightbox shot={zoomed} onClose={closeZoom} />
    </section>
  )
}
