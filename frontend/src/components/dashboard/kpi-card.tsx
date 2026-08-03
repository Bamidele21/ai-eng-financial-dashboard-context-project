import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'
import { type LucideIcon } from 'lucide-react'

interface KPICardProps {
  label: string
  value: string
  helperText: string
  icon: LucideIcon
  variant: 'income' | 'outcome' | 'profit' | 'profitPercent'
  loading?: boolean
}

const variantStyles: Record<KPICardProps['variant'], { badge: string; icon: string }> = {
  income: {
    badge: 'bg-[var(--income-badge)] text-[var(--income-badge-fg)]',
    icon: 'text-[var(--income-badge-fg)]',
  },
  outcome: {
    badge: 'bg-[var(--outcome-badge)] text-[var(--outcome-badge-fg)]',
    icon: 'text-[var(--outcome-badge-fg)]',
  },
  profit: {
    badge: 'bg-[var(--profit-badge)] text-[var(--profit-badge-fg)]',
    icon: 'text-[var(--profit-badge-fg)]',
  },
  profitPercent: {
    badge: 'bg-[var(--profit-badge)] text-[var(--profit-badge-fg)]',
    icon: 'text-[var(--profit-badge-fg)]',
  },
}

export function KPICard({ label, value, helperText, icon: Icon, variant, loading }: KPICardProps) {
  const styles = variantStyles[variant]

  if (loading) {
    return (
      <Card className="border-border/60" aria-busy="true" aria-live="polite">
        <CardContent className="p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-8 w-8 rounded-lg" />
          </div>
          <Skeleton className="h-8 w-36" />
          <Skeleton className="h-3 w-44" />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card
      className="group border-border/60 transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-border hover:ring-[3px] hover:ring-sky-400/60 hover:shadow-[0_0_0_1px_rgba(56,189,248,0.45),0_18px_38px_rgba(2,132,199,0.22)] motion-reduce:transform-none motion-reduce:transition-none"
      role="article"
    >
      <CardContent className="p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-muted-foreground tracking-wide uppercase text-pretty">
            {label}
          </span>
          <span
            aria-hidden="true"
            className={cn(
              'p-1.5 rounded-lg transition-transform duration-300 ease-out group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none',
              styles.badge,
            )}
          >
            <Icon size={16} className={styles.icon} />
          </span>
        </div>
        <p className="text-3xl font-semibold tracking-tight text-foreground">{value}</p>
        <p className="text-xs text-muted-foreground leading-relaxed">{helperText}</p>
      </CardContent>
    </Card>
  )
}
