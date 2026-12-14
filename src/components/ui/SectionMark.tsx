import { navItems, sectionNumber, sectionTotal } from '@/content/profile'
import { useT } from '@/app/providers/locale-context'
import { cn } from '@/lib/cn'

interface SectionMarkProps {
  /** Section id from navItems; drives the number and the label. */
  id: string
  className?: string
}

/** The running index that opens every section: number, name, a rule that
 *  fills the row, and the position out of the total. It is what makes the
 *  page read as chapters instead of a stack of cards. */
export function SectionMark({ id, className }: SectionMarkProps) {
  const t = useT()
  const item = navItems.find((entry) => entry.id === id)
  if (!item) return null

  return (
    <div className={cn('kicker flex items-center gap-4 text-ink-subtle', className)}>
      <span className="text-brand-500">[ {sectionNumber(id)} ]</span>
      <span className="text-ink">{t(item.label)}</span>
      <span aria-hidden className="h-px flex-1 bg-current opacity-30" />
      <span aria-hidden>
        {sectionNumber(id)} / {sectionTotal}
      </span>
    </div>
  )
}
