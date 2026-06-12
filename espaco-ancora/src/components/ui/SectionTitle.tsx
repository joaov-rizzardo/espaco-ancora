import { cn } from '@/lib/utils'

interface SectionTitleProps {
  badge?: string
  title: string
  subtitle?: string
  align?: 'center' | 'left'
  className?: string
}

export function SectionTitle({
  badge,
  title,
  subtitle,
  align = 'center',
  className,
}: SectionTitleProps) {
  const isCenter = align === 'center'

  return (
    <div className={cn('mb-12', isCenter && 'text-center', className)}>
      {badge && (
        <span
          className="inline-block mb-3 text-xs font-medium uppercase tracking-[0.1em] text-[var(--color-sage)]"
        >
          {badge}
        </span>
      )}
      <h2
        className="font-playfair text-4xl font-normal leading-tight text-[var(--color-deep)] mb-4
          max-sm:text-[1.75rem]"
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'text-[var(--color-muted)] text-base leading-relaxed',
            isCenter && 'mx-auto max-w-[560px]'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
