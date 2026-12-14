import type { CSSProperties } from 'react'
import { manifesto } from '@/content/profile'
import { useT } from '@/app/providers/locale-context'
import { useScrollProgress } from '@/hooks/useScrollProgress'

/** Cobalt band with one paragraph that lights up word by word while it is
 *  pinned. Each word reads the band's `--p` against its own index. */
export function Manifesto() {
  const t = useT()
  const ref = useScrollProgress<HTMLElement>({ mode: 'pin' })
  const words = t(manifesto).split(' ')

  return (
    <section
      ref={ref}
      aria-label={t({ pt: 'Manifesto', en: 'Manifesto' })}
      className="on-cobalt seam-top relative h-[230vh]"
    >
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <div className="section-shell">
          <p className="kicker mb-8 flex items-center gap-3 opacity-80">
            <span className="h-px w-10 bg-current" />
            {t({ pt: 'Como eu trabalho', en: 'How I work' })}
          </p>
          <p className="display max-w-6xl text-[clamp(2.2rem,5.6vw,5.4rem)] leading-[1.02]">
            {/* Read as one sentence by screen readers; the split is visual. */}
            <span className="sr-only">{t(manifesto)}</span>
            <span aria-hidden>
              {words.map((word, index) => (
                <span
                  key={`${word}-${index}`}
                  className="lit-word"
                  style={{ '--i': index, '--n': words.length } as CSSProperties}
                >
                  {word}{' '}
                </span>
              ))}
            </span>
          </p>
        </div>

        {/* Big quiet mark in the corner, so the band is not just a text slide. */}
        <span
          aria-hidden
          className="display pointer-events-none absolute -bottom-[0.22em] right-[-0.04em] select-none text-[clamp(10rem,30vw,28rem)] italic leading-none text-on-cobalt/[0.08]"
          style={{ transform: 'translateY(calc((1 - var(--p, 0)) * 18%))' }}
        >
          LC
        </span>
      </div>
    </section>
  )
}
