import { cn } from '@/lib/utils'
import type { HTMLAttributes } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean
}

export function Card({ hover = true, className, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'bg-white rounded-2xl p-6',
        'shadow-[0_4px_24px_rgba(44,62,53,0.08)]',
        hover &&
          'transition-all duration-300 hover:shadow-[0_8px_32px_rgba(44,62,53,0.14)] hover:-translate-y-1',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
