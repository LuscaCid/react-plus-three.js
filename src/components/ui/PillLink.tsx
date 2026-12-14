import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/cn'

type Tone = 'cobalt' | 'ink' | 'paper' | 'outline'

const toneClass: Record<Tone, string> = {
  cobalt: 'bg-cobalt text-on-cobalt',
  ink: 'bg-ink text-bg',
  paper: 'bg-on-cobalt text-cobalt-ink',
  outline: 'border border-line/25 text-ink',
}

const tileClass: Record<Tone, string> = {
  cobalt: 'bg-on-cobalt text-cobalt',
  ink: 'bg-cobalt text-on-cobalt',
  paper: 'bg-cobalt text-on-cobalt',
  outline: 'bg-line/10',
}

interface PillLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  tone?: Tone
  /** Internal route: rendered as a router Link instead of an anchor. */
  to?: string
  icon?: ReactNode
  children: ReactNode
}

/** Pill with a square arrow tile on the right. On hover the arrow leaves
 *  through the top-right corner and a copy comes in from the bottom-left. */
export function PillLink({
  tone = 'cobalt',
  to,
  icon,
  className,
  children,
  ...rest
}: PillLinkProps) {
  const classes = cn(
    'group inline-flex items-center gap-3 rounded-full py-1.5 pl-5 pr-1.5 text-sm font-medium',
    'transition-transform duration-300 hover:-translate-y-0.5',
    toneClass[tone],
    className,
  )

  const body = (
    <>
      <span>{children}</span>
      <span
        className={cn(
          'relative grid h-9 w-9 place-items-center overflow-hidden rounded-full',
          tileClass[tone],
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
      <Link to={to} className={classes}>
        {body}
      </Link>
    )
  }

  return (
    <a className={classes} {...rest}>
      {body}
    </a>
  )
}
