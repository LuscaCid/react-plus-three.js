import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { useT } from '@/app/providers/locale-context'
import type { ProductScreenshot } from '@/content/products'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'
import { setSmoothScrollPaused } from '@/lib/smooth-scroll'

interface LightboxProps {
  shot: ProductScreenshot | null
  onClose: () => void
}

/** Full-size view of a capture. Escape, the close button or a click on the
 *  backdrop dismiss it; focus moves in and back out. */
export function Lightbox({ shot, onClose }: LightboxProps) {
  const t = useT()
  const closeRef = useRef<HTMLButtonElement>(null)
  const open = shot !== null

  useLockBodyScroll(open)

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    setSmoothScrollPaused(true)
    closeRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'Tab') {
        event.preventDefault()
        closeRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      setSmoothScrollPaused(false)
      previous?.focus()
    }
  }, [open, onClose])

  if (!shot) return null

  // Portalled: the products section is its own stacking context (for the
  // blended headlines), which would otherwise trap the dialog under the header.
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t(shot.label)}
      className="fixed inset-0 z-[85] flex animate-fade-up flex-col bg-night/70 p-3 text-on-night backdrop-blur-2xl backdrop-saturate-150 sm:p-6"
      onClick={onClose}
    >
      <div className="mb-3 flex items-center justify-between gap-4">
        <p className="kicker truncate text-on-night/80">{t(shot.label)}</p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="flex items-center gap-2 rounded-full bg-on-night px-4 py-2 text-night"
        >
          <span className="kicker">{t({ pt: 'Fechar', en: 'Close' })}</span>
          <X size={15} />
        </button>
      </div>
      <div className="grid min-h-0 flex-1 place-items-center">
        <img
          src={shot.src}
          alt={t(shot.alt)}
          width={shot.width}
          height={shot.height}
          className="max-h-full max-w-full rounded-xl object-contain shadow-2xl"
          onClick={(event) => event.stopPropagation()}
        />
      </div>
      <p className="mx-auto mt-3 max-w-3xl text-center text-sm text-on-night/70">{t(shot.alt)}</p>
    </div>,
    document.body,
  )
}
