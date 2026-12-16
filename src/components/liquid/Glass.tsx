import type React from 'react'
import { forwardRef, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties, ElementType, HTMLAttributes, ReactNode, Ref } from 'react'
import { displacementMap, nextFilterId, supportsRefraction } from '@/lib/liquid'
import type { LensProfile } from '@/lib/liquid'
import { cn } from '@/lib/cn'

export type GlassShape = 'rect' | 'pill' | 'circle'
export type GlassTint = 'clear' | 'cobalt' | 'ink' | 'bubble'

export interface GlassProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType
  shape?: GlassShape
  /** Corner radius in px for `rect`. Ignored by pill and circle. */
  radius?: number
  /** Width of the refracting rim in px. */
  bezel?: number
  /** Largest sideways pull of the backdrop, in px. */
  refraction?: number
  /** Chromatic split between the colour channels, 0..0.4. */
  chroma?: number
  /** Frost blur in px applied before the refraction. */
  frost?: number
  /** `lens` bends the whole disc (droplets), `bezel` only the rim. */
  profile?: LensProfile
  tint?: GlassTint
  /** Opt out of the SVG refraction (keeps the CSS material). */
  refract?: boolean
  /** Specular hotspot that follows the pointer, plus a small lift. */
  interactive?: boolean
  children?: ReactNode
  // Anything the underlying tag accepts (href, type, disabled...).
  [key: string]: unknown
}

interface FilterState {
  url: string
  width: number
  height: number
}

const QUANTUM = 4
const q = (value: number) => Math.max(QUANTUM, Math.round(value / QUANTUM) * QUANTUM)

/** The one material every surface on the site is made of.
 *
 *  It always renders the CSS glass (`.lg` in glass.css). On Chromium it also
 *  measures itself, paints a displacement map for its exact shape and plugs
 *  an SVG filter into its own backdrop-filter, so the rim really bends what
 *  is behind it, with the colour channels splitting slightly at the edge. */
export const Glass = forwardRef(function Glass(
  {
    as: Tag = 'div',
    shape = 'rect',
    radius = 24,
    bezel,
    refraction,
    chroma = 0.06,
    frost = 10,
    profile = 'bezel',
    tint = 'clear',
    refract = true,
    interactive = false,
    className,
    style,
    children,
    onPointerMove,
    onPointerLeave,
    ...rest
  }: GlassProps,
  forwarded: Ref<HTMLElement>,
) {
  const node = useRef<HTMLElement | null>(null)
  const id = useMemo(nextFilterId, [])
  const [filter, setFilter] = useState<FilterState | null>(null)
  const enabled = refract && supportsRefraction()

  const setRef = useCallback(
    (element: HTMLElement | null) => {
      node.current = element
      if (typeof forwarded === 'function') forwarded(element)
      else if (forwarded)
        (forwarded as React.MutableRefObject<HTMLElement | null>).current = element
    },
    [forwarded],
  )

  useEffect(() => {
    const element = node.current
    if (!enabled || !element || typeof ResizeObserver === 'undefined') return

    let frame = 0
    let last = ''
    const build = () => {
      frame = 0
      const width = q(element.offsetWidth)
      const height = q(element.offsetHeight)
      const key = `${width}x${height}`
      if (key === last) return
      last = key
      const r =
        shape === 'circle'
          ? Math.min(width, height) / 2
          : shape === 'pill'
            ? height / 2
            : Math.min(radius, width / 2, height / 2)
      const rim = bezel ?? (shape === 'pill' ? Math.min(height / 2, 16) : 22)
      const url = displacementMap({ width, height, radius: r, bezel: rim, profile })
      if (url) setFilter({ url, width, height })
    }

    const observer = new ResizeObserver(() => {
      if (!frame) frame = requestAnimationFrame(build)
    })
    observer.observe(element)
    build()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [enabled, shape, radius, bezel, profile])

  const handleMove = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      onPointerMove?.(event as never)
      if (!interactive || event.pointerType !== 'mouse') return
      const rect = event.currentTarget.getBoundingClientRect()
      event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
      event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
    },
    [interactive, onPointerMove],
  )

  // Default pull: a quarter of the rim for flat glass, a fifth of the
  // diameter for a droplet.
  const pull =
    refraction ??
    (profile === 'lens'
      ? Math.min(filter?.width ?? 0, filter?.height ?? 0) * 0.11
      : (bezel ?? 22) * 0.9)
  const scale = pull * 2

  const finalStyle: CSSProperties = {
    ...(style as CSSProperties),
    ['--lg-frost' as string]: `${frost}px`,
  }
  if (filter) {
    const value = `url(#${id}) saturate(var(--lg-sat, 1.6)) brightness(var(--lg-bright, 1.04))`
    finalStyle.backdropFilter = value
    finalStyle.WebkitBackdropFilter = value
  }

  const split = chroma > 0
  return (
    <Tag
      ref={setRef}
      className={cn(
        'lg',
        `lg--${shape}`,
        `lg--${tint}`,
        interactive && 'lg--interactive',
        filter && 'lg--refract',
        className,
      )}
      style={finalStyle}
      onPointerMove={handleMove}
      onPointerLeave={onPointerLeave}
      {...rest}
    >
      {filter && (
        <svg aria-hidden className="lg-defs" width="0" height="0" focusable="false">
          <filter
            id={id}
            x="0"
            y="0"
            width={filter.width}
            height={filter.height}
            filterUnits="userSpaceOnUse"
            primitiveUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur
              in="SourceGraphic"
              stdDeviation={frost}
              edgeMode="duplicate"
              result="src"
            />
            <feImage
              href={filter.url}
              x="0"
              y="0"
              width={filter.width}
              height={filter.height}
              preserveAspectRatio="none"
              result="map"
            />
            {split ? (
              <>
                <feDisplacementMap
                  in="src"
                  in2="map"
                  scale={scale}
                  xChannelSelector="R"
                  yChannelSelector="G"
                  result="dr"
                />
                <feColorMatrix
                  in="dr"
                  type="matrix"
                  values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
                  result="r"
                />
                <feDisplacementMap
                  in="src"
                  in2="map"
                  scale={scale * (1 - chroma)}
                  xChannelSelector="R"
                  yChannelSelector="G"
                  result="dg"
                />
                <feColorMatrix
                  in="dg"
                  type="matrix"
                  values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
                  result="g"
                />
                <feDisplacementMap
                  in="src"
                  in2="map"
                  scale={scale * (1 - chroma * 2)}
                  xChannelSelector="R"
                  yChannelSelector="G"
                  result="db"
                />
                <feColorMatrix
                  in="db"
                  type="matrix"
                  values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
                  result="b"
                />
                <feComposite in="r" in2="g" operator="arithmetic" k2="1" k3="1" result="rg" />
                <feComposite in="rg" in2="b" operator="arithmetic" k2="1" k3="1" />
              </>
            ) : (
              <feDisplacementMap
                in="src"
                in2="map"
                scale={scale}
                xChannelSelector="R"
                yChannelSelector="G"
              />
            )}
          </filter>
        </svg>
      )}
      {children}
    </Tag>
  )
})
