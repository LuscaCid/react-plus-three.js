import type { CSSProperties } from 'react'
import { reel } from '@/content/screens'
import { useT } from '@/app/providers/locale-context'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { Glass } from '@/components/liquid/Glass'

/** The first thing below the fold is the work itself. A real capture of Plune
 *  starts as a framed window and opens up to the full viewport as you scroll;
 *  past the middle it hands over to MyWedding. Behind it, a line of type
 *  slides sideways at the same pace, so the motion has something to read
 *  against.
 *
 *  Everything is driven by the single `--p` the hook writes, in CSS. */
export function ShowReel() {
  const t = useT()
  const ref = useScrollProgress<HTMLElement>({ mode: 'pin' })

  // Only products that already have a capture take part.
  const entries = reel.flatMap((entry) => (entry.shot ? [{ ...entry, shot: entry.shot }] : []))
  const first = entries[0]
  const second = entries[1]
  if (!first) return null

  // --e: how far the window has opened (done at 55% of the track).
  // --s: how far the second capture has wiped up over the first (62%..84%).
  const vars = {
    '--e': 'min(1, var(--p, 0) * 1.8)',
    '--s': 'clamp(0, (var(--p, 0) - 0.62) * 4.5, 1)',
  } as CSSProperties

  return (
    <section
      ref={ref}
      aria-label={t({ pt: 'Os produtos em uso', en: 'The products in use' })}
      className="relative h-[260vh]"
      style={vars}
    >
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <p
          aria-hidden
          className="display pointer-events-none absolute left-0 top-1/2 whitespace-nowrap text-[clamp(5rem,16vw,15rem)] text-line/[0.07]"
          style={{ transform: 'translate(calc(8vw - var(--p, 0) * 70vw), -50%)' }}
        >
          {t({
            pt: 'interface — motor — mensageria — cobrança — deploy —',
            en: 'interface — engine — messaging — billing — deploy —',
          })}
        </p>

        <div
          className="relative h-full w-full"
          style={{
            clipPath:
              'inset(calc((1 - var(--e)) * 16%) calc((1 - var(--e)) * 12%) round calc((1 - var(--e)) * 28px))',
          }}
        >
          <figure className="absolute inset-0 bg-night">
            <img
              src={first.shot.src}
              alt={t(first.shot.alt)}
              width={first.shot.width}
              height={first.shot.height}
              decoding="async"
              className="h-full w-full object-cover object-[38%_0%] md:object-left-top"
              style={{ transform: 'scale(calc(1.12 - var(--e) * 0.12))' }}
            />
          </figure>

          {second && (
            <figure
              className="absolute inset-0 bg-night"
              style={{ clipPath: 'inset(calc((1 - var(--s)) * 100%) 0 0 0)' }}
            >
              <img
                src={second.shot.src}
                alt={t(second.shot.alt)}
                width={second.shot.width}
                height={second.shot.height}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[38%_0%] md:object-left-top"
                style={{ transform: 'translateY(calc((1 - var(--s)) * -12%))' }}
              />
            </figure>
          )}

          {/* A loose lens crosses the capture with the scroll and magnifies
              whatever UI passes under it. */}
          <Glass
            aria-hidden
            shape="circle"
            profile="lens"
            tint="bubble"
            frost={0}
            chroma={0.06}
            className="absolute z-[2] h-[min(30vw,22rem)] w-[min(30vw,22rem)]"
            style={{
              left: 'calc(6% + var(--p, 0) * 62%)',
              top: 'calc(18% + var(--p, 0) * 18%)',
            }}
          >
            <span className="bubble-crescent" />
            <span className="bubble-crescent bubble-crescent--back" />
            <span className="bubble-glint" />
          </Glass>

          {/* Caption: a dark glass slab floating over the capture. */}
          <div className="absolute inset-x-0 bottom-0 z-[3] px-3 pb-4 sm:px-8 sm:pb-8">
            <Glass
              tint="ink"
              radius={32}
              frost={18}
              className="mx-auto flex max-w-content flex-wrap items-end justify-between gap-4 px-5 py-5 sm:px-8 sm:py-6 [&>*]:relative [&>*]:z-[4]"
            >
              <div className="relative h-[5.5rem] min-w-[16rem] flex-1 overflow-hidden">
                {[first, second].map((entry, index) =>
                  entry ? (
                    <div
                      key={entry.id}
                      className="absolute inset-x-0 bottom-0"
                      style={{
                        transform:
                          index === 0
                            ? 'translateY(calc(var(--s) * -110%))'
                            : 'translateY(calc((1 - var(--s)) * 110%))',
                      }}
                    >
                      <p className="kicker text-on-night/70">
                        {String(index + 1).padStart(2, '0')} — {t(entry.shot.label)}
                      </p>
                      <p className="display mt-2 text-4xl sm:text-5xl">
                        {entry.name}{' '}
                        <em className="text-brand-300">{t(entry.status).toLowerCase()}</em>
                      </p>
                    </div>
                  ) : null,
                )}
              </div>
              <Glass
                as="a"
                href="#produtos"
                shape="pill"
                tint="cobalt"
                interactive
                frost={4}
                className="kicker px-5 py-3"
              >
                <span className="relative z-[4]">
                  {t({ pt: 'Ver os dois por dentro', en: 'See both inside' })}
                </span>
              </Glass>
            </Glass>
          </div>
        </div>
      </div>
    </section>
  )
}
