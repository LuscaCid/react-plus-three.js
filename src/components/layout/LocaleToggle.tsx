import { useLocale } from '@/app/providers/locale-context'
import type { Locale } from '@/lib/types'
import { cn } from '@/lib/cn'
import { Glass } from '@/components/liquid/Glass'

const OPTIONS: { value: Locale; short: string; full: string }[] = [
  { value: 'pt', short: 'PT', full: 'Portugues' },
  { value: 'en', short: 'EN', full: 'English' },
]

export function LocaleToggle({ className }: { className?: string }) {
  const { locale, setLocale } = useLocale()

  return (
    <Glass
      shape="pill"
      frost={8}
      role="radiogroup"
      aria-label={locale === 'pt' ? 'Idioma' : 'Language'}
      className={cn('inline-flex items-center gap-0.5 p-1', className)}
    >
      {OPTIONS.map(({ value, short, full }) => {
        const active = locale === value
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={full}
            onClick={() => setLocale(value)}
            className={cn(
              'rounded-full px-2.5 py-1 font-mono text-xs transition',
              active
                ? 'relative z-[4] bg-cobalt text-on-cobalt shadow-[inset_0_1px_1px_rgb(255_255_255/0.5),0_6px_14px_-6px_rgb(var(--cobalt)/0.9)]'
                : 'relative z-[4] text-ink-subtle hover:text-ink',
            )}
          >
            {short}
          </button>
        )
      })}
    </Glass>
  )
}
