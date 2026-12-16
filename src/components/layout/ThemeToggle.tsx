import { Monitor, Moon, Sun } from 'lucide-react'
import { useTheme } from '@/app/providers/theme-context'
import { useT } from '@/app/providers/locale-context'
import type { Theme } from '@/lib/types'
import { cn } from '@/lib/cn'
import { Glass } from '@/components/liquid/Glass'

const OPTIONS: { value: Theme; Icon: typeof Sun; label: { pt: string; en: string } }[] = [
  { value: 'light', Icon: Sun, label: { pt: 'Tema claro', en: 'Light theme' } },
  { value: 'dark', Icon: Moon, label: { pt: 'Tema escuro', en: 'Dark theme' } },
  { value: 'system', Icon: Monitor, label: { pt: 'Tema do sistema', en: 'System theme' } },
]

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme()
  const t = useT()

  return (
    <Glass
      shape="pill"
      frost={8}
      role="radiogroup"
      aria-label={t({ pt: 'Tema', en: 'Theme' })}
      className={cn('inline-flex items-center gap-0.5 p-1', className)}
    >
      {OPTIONS.map(({ value, Icon, label }) => {
        const active = theme === value
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={t(label)}
            title={t(label)}
            onClick={() => setTheme(value)}
            className={cn(
              'grid h-8 w-8 place-items-center rounded-full transition',
              active
                ? 'relative z-[4] bg-cobalt text-on-cobalt shadow-[inset_0_1px_1px_rgb(255_255_255/0.5),0_6px_14px_-6px_rgb(var(--cobalt)/0.9)]'
                : 'relative z-[4] text-ink-subtle hover:text-ink',
            )}
          >
            <Icon size={15} strokeWidth={2} />
          </button>
        )
      })}
    </Glass>
  )
}
