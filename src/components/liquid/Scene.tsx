import { useId } from 'react'
import type { CSSProperties } from 'react'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { cn } from '@/lib/cn'

/** What the glass looks through. Glass with nothing behind it is just a grey
 *  box, so every section gets a few solid, lit forms to bend: thick ribbons
 *  and arches in the scene's own ink (white on night, ink on paper), and a
 *  polished cobalt sphere. They drift on their own and slide with the scroll
 *  at different speeds, which is what keeps the refraction alive. */

export type ShapeKind = 'ribbon' | 'arch' | 'hook' | 'ring' | 'blob' | 'orb' | 'dark-orb'

export interface ShapeSpec {
  kind: ShapeKind
  /** Box placement inside the section, any CSS length. */
  top?: string
  left?: string
  right?: string
  bottom?: string
  size: string
  /** Resting angle, degrees. */
  rotate?: number
  /** Extra degrees turned across one pass of the section. */
  spin?: number
  /** Vertical parallax across one pass, in vh. Positive drifts up. */
  speed?: number
  /** Seconds of the idle wobble; 0 freezes it. */
  wobble?: number
  opacity?: number
}

function ShapeSvg({ kind, gid }: { kind: ShapeKind; gid: string }) {
  const stroke = `url(#${gid})`
  switch (kind) {
    case 'ribbon':
      return (
        <svg viewBox="0 0 200 200" className="h-full w-full overflow-visible">
          <path
            d="M24 52 C 92 6, 178 40, 132 96 S 34 150, 112 182"
            fill="none"
            stroke={stroke}
            strokeWidth="46"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'arch':
      return (
        <svg viewBox="0 0 200 200" className="h-full w-full overflow-visible">
          <path
            d="M30 170 C 30 70, 170 70, 170 170"
            fill="none"
            stroke={stroke}
            strokeWidth="44"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'hook':
      return (
        <svg viewBox="0 0 200 200" className="h-full w-full overflow-visible">
          <path
            d="M150 30 C 60 20, 20 100, 70 150 C 110 190, 176 160, 168 112"
            fill="none"
            stroke={stroke}
            strokeWidth="40"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'ring':
      return (
        <svg viewBox="0 0 200 200" className="h-full w-full overflow-visible">
          <circle cx="100" cy="100" r="72" fill="none" stroke={stroke} strokeWidth="26" />
        </svg>
      )
    case 'blob':
      return (
        <svg viewBox="0 0 200 200" className="h-full w-full overflow-visible">
          <path
            d="M104 12 C 156 8, 194 52, 186 104 C 180 152, 140 192, 92 186 C 42 180, 8 140, 16 92 C 24 44, 58 16, 104 12 Z"
            fill={stroke}
          />
        </svg>
      )
    default:
      return null
  }
}

export function Shape({
  kind,
  top,
  left,
  right,
  bottom,
  size,
  rotate = 0,
  spin = 0,
  speed = 0,
  wobble = 18,
  opacity,
}: ShapeSpec) {
  const gid = useId().replace(/:/g, '')
  const isOrb = kind === 'orb' || kind === 'dark-orb'

  return (
    <div
      className="scene-shape"
      style={
        {
          top,
          left,
          right,
          bottom,
          width: size,
          height: size,
          opacity,
          '--r': `${rotate}deg`,
          '--spin': `${spin}deg`,
          '--speed': `${speed}vh`,
        } as CSSProperties
      }
    >
      <div
        className={cn('h-full w-full', wobble > 0 && 'scene-wobble')}
        style={wobble > 0 ? { animationDuration: `${wobble}s` } : undefined}
      >
        {isOrb ? (
          <div className={kind === 'orb' ? 'scene-orb' : 'scene-orb scene-orb--dark'} />
        ) : (
          <>
            <svg width="0" height="0" className="absolute">
              <defs>
                <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" style={{ stopColor: 'rgb(var(--shape-lit))' }} />
                  <stop offset="0.55" style={{ stopColor: 'rgb(var(--shape))' }} />
                  <stop offset="1" style={{ stopColor: 'rgb(var(--shape-shade))' }} />
                </linearGradient>
              </defs>
            </svg>
            <ShapeSvg kind={kind} gid={gid} />
          </>
        )}
      </div>
    </div>
  )
}

interface SceneProps {
  shapes: ShapeSpec[]
  className?: string
  /** Read `--p` from the parent (e.g. a pinned section) instead of writing
   *  its own pass progress. */
  inherit?: boolean
}

/** Absolute layer filling its section. It writes its own `--p` (one full pass
 *  across the viewport) that the shapes read for their parallax. */
export function Scene({ shapes, className, inherit = false }: SceneProps) {
  const ref = useScrollProgress<HTMLDivElement>({ mode: 'pass' })
  return (
    <div ref={inherit ? undefined : ref} aria-hidden className={cn('scene', className)}>
      {shapes.map((shape, index) => (
        <Shape key={index} {...shape} />
      ))}
    </div>
  )
}
