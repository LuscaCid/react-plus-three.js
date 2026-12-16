import { useRef } from 'react'
import type { CSSProperties } from 'react'
import { Glass } from './Glass'
import { cn } from '@/lib/cn'

export interface BubbleProps {
  /** CSS size of the droplet, e.g. "18vw" or "clamp(6rem,20vw,22rem)". */
  size: string
  /** Position inside the nearest positioned ancestor. */
  top?: string
  left?: string
  right?: string
  bottom?: string
  /** How strongly it answers the pointer and the scroll (0 = not at all). */
  depth?: number
  /** Seconds for one idle drift cycle; negative delay staggers them. */
  drift?: number
  delay?: number
  /** Squash the droplet a little so it reads as liquid, not as a circle. */
  squash?: number
  /** The pointer can grab and throw it around. */
  draggable?: boolean
  className?: string
}

/** A loose droplet of glass: clear, magnifying, with a lit crescent on two
 *  sides and the rainbow fringe of real dispersion at its rim.
 *
 *  Three nested layers so the motions never fight: the outer one is placed
 *  and reads `--mx/--my/--p` from the section for parallax, the middle one
 *  carries the drag offset, the inner one drifts on its own. */
export function Bubble({
  size,
  top,
  left,
  right,
  bottom,
  depth = 1,
  drift = 14,
  delay = 0,
  squash = 0.04,
  draggable = false,
  className,
}: BubbleProps) {
  const grab = useRef<HTMLDivElement>(null)

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!draggable) return
    const el = grab.current
    if (!el) return
    event.preventDefault()
    el.setPointerCapture(event.pointerId)
    const startX = event.clientX
    const startY = event.clientY
    const base = (el.dataset.offset ?? '0,0').split(',').map(Number)
    const bx = base[0] ?? 0
    const by = base[1] ?? 0
    el.dataset.dragging = 'true'

    const move = (e: PointerEvent) => {
      const x = bx + e.clientX - startX
      const y = by + e.clientY - startY
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`
      el.dataset.offset = `${x},${y}`
    }
    const up = () => {
      el.dataset.dragging = 'false'
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
  }

  return (
    <div
      aria-hidden
      className={cn('bubble-place', className)}
      style={
        {
          top,
          left,
          right,
          bottom,
          width: size,
          height: size,
          '--depth': depth,
        } as CSSProperties
      }
    >
      <div
        ref={grab}
        className={cn('bubble-grab', draggable && 'bubble-grab--live')}
        onPointerDown={onPointerDown}
      >
        <div
          className="bubble-drift"
          style={
            {
              animationDuration: `${drift}s`,
              animationDelay: `${delay}s`,
              '--squash': squash,
            } as CSSProperties
          }
        >
          <Glass
            shape="circle"
            profile="lens"
            tint="bubble"
            frost={0}
            chroma={0.07}
            className="h-full w-full"
          >
            <span className="bubble-crescent" />
            <span className="bubble-crescent bubble-crescent--back" />
            <span className="bubble-glint" />
          </Glass>
        </div>
      </div>
    </div>
  )
}
