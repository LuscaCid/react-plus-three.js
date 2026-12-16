import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Glass } from '@/components/liquid/Glass'
import type { GlassTint } from '@/components/liquid/Glass'
import { cn } from '@/lib/cn'

type Tone = 'cobalt' | 'ink' | 'paper' | 'outline' | 'glass'

/** Every tone is glass now; they differ only in what the glass is tinted
 *  with. `ink`, `paper` and `outline` are kept as names so call sites read
 *  the same, and all land on clear glass. */
const tintOf: Record<Tone, GlassTint> = {
  cobalt: 'cobalt',
  ink: 'clear',
  paper: 'clear',
  outline: 'clear',
  glass: 'clear',
}

interface PillLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  tone?: Tone
  /** Internal route: rendered as a router Link instead of an anchor. */
  to?: string
  icon?: ReactNode
  children: ReactNode
}

/** Glass capsule with a droplet on the right holding the arrow. On hover the
 *  arrow leaves through the top-right corner and a copy comes in from the
 *  bottom-left, while the specular follows the pointer. */
export function PillLink({
  tone = 'cobalt',
  to,
  icon,
  className,
  children,
  ...rest
}: PillLinkProps) {
  const tint = tintOf[tone]
  const classes = cn(
    'group inline-flex items-center gap-3 py-1.5 pl-5 pr-1.5 text-sm font-medium',
    tint === 'clear' && 'text-ink',
    className,
  )

  const body = (
    <>
      <span className="relative z-[4]">{children}</span>
      <span
        className={cn(
          'relative z-[4] grid h-9 w-9 place-items-center overflow-hidden rounded-full',
          tint === 'cobalt'
            ? 'bg-on-cobalt text-cobalt shadow-[inset_0_-2px_4px_rgb(var(--cobalt)/0.25)]'
            : 'bg-cobalt text-on-cobalt shadow-[inset_0_1px_1px_rgb(255_255_255/0.5),0_6px_16px_-6px_rgb(var(--cobalt)/0.9)]',
        )}
      >
        {icon ?? (
          <>
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-6 group-hover:translate-x-6"
            />
            <ArrowUpRight
              size={16}
              aria-hidden
              className="absolute -translate-x-6 translate-y-6 transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0"
            />
          </>
        )}
      </span>
    </>
  )

  if (to) {
    return (
      <Glass as={Link} to={to} shape="pill" tint={tint} interactive frost={6} className={classes}>
        {body}
      </Glass>
    )
  }

  return (
    <Glass as="a" shape="pill" tint={tint} interactive frost={6} className={classes} {...rest}>
      {body}
    </Glass>
  )
}
