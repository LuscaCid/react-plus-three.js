import type { CSSProperties } from 'react'
import { reel } from '@/content/screens'
import { useT } from '@/app/providers/locale-context'
import { useScrollProgress } from '@/hooks/useScrollProgress'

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

          {/* Caption bar: which product, which screen, and a link out. */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/90 via-night/50 to-transparent px-5 pb-6 pt-24 text-on-night sm:px-10 sm:pb-10">
            <div className="mx-auto flex max-w-[96rem] flex-wrap items-end justify-between gap-4">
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
              <a
                href="#produtos"
                className="kicker rounded-full border border-on-night/30 px-4 py-2.5 text-on-night transition hover:bg-on-night hover:text-night"
              >
                {t({ pt: 'Ver os dois por dentro', en: 'See both inside' })}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
