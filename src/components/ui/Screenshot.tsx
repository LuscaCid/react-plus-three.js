import { ImageIcon, Maximize2 } from 'lucide-react'
import { useT } from '@/app/providers/locale-context'
import type { ProductScreenshot } from '@/content/products'
import { cn } from '@/lib/cn'
import { Glass } from '@/components/liquid/Glass'

interface ScreenshotProps {
  shot?: ProductScreenshot
  /** Fallback aspect-ratio for the empty slot, e.g. "1600 / 758". */
  ratio: string
  /** Shown in the address bar when there is no capture yet. */
  fallbackLabel: string
  /** Opens the capture full size. Without it the frame is not clickable. */
  onZoom?: () => void
  eager?: boolean
  className?: string
}

/** A capture inside a browser window: address bar with the real domain, the
 *  image underneath. When zoomable, the whole frame is the button. */
export function Screenshot({
  shot,
  ratio,
  fallbackLabel,
  onZoom,
  eager,
  className,
}: ScreenshotProps) {
  const t = useT()
  const label = shot ? t(shot.label) : fallbackLabel

  const body = (
    <>
      <div className="relative z-[4] flex items-center gap-3 px-3 pb-2.5 pt-1">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-line/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-line/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-cobalt" />
        </span>
        <span className="mx-auto max-w-[70%] truncate rounded-full bg-line/[0.07] px-4 py-1 font-mono text-[0.68rem] text-ink-muted shadow-[inset_0_1px_2px_rgb(0_0_0/0.15)]">
          {label}
        </span>
        {onZoom && (
          <Maximize2
            size={14}
            aria-hidden
            className="text-ink-subtle transition group-hover:text-brand-500"
          />
        )}
      </div>

      <div
        style={{ aspectRatio: shot ? `${shot.width} / ${shot.height}` : ratio }}
        className="relative z-[4] overflow-hidden rounded-[0.9rem] shadow-[0_0_0_1px_rgb(var(--line)/0.08),0_10px_30px_-12px_rgb(0_0_0/0.5)]"
      >
        {shot ? (
          <img
            src={shot.src}
            alt={t(shot.alt)}
            width={shot.width}
            height={shot.height}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
          />
        ) : (
          <div className="grid h-full w-full place-items-center bg-paper-2">
            <div className="flex flex-col items-center gap-2 text-ink-subtle">
              <ImageIcon size={22} />
              <span className="font-mono text-[0.68rem]">
                {t({ pt: 'captura em breve', en: 'screenshot coming soon' })}
              </span>
            </div>
          </div>
        )}
      </div>
    </>
  )

  // A thick slab of glass around the capture: the rim bends whatever forms
  // drift behind the deck.
  const frame = cn('group block w-full p-2.5 text-left sm:p-3', className)

  if (onZoom && shot) {
    return (
      <Glass
        as="button"
        type="button"
        radius={26}
        bezel={14}
        frost={14}
        onClick={onZoom}
        aria-label={`${t({ pt: 'Ampliar', en: 'Enlarge' })}: ${label}`}
        className={cn(frame, 'cursor-zoom-in')}
      >
        {body}
      </Glass>
    )
  }

  return (
    <Glass as="figure" radius={26} bezel={14} frost={14} className={frame}>
      {body}
    </Glass>
  )
}
