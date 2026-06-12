'use client'

import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  className,
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 font-sans font-medium rounded-lg transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2'

  const variants = {
    primary:
      'bg-[var(--color-sage)] text-white hover:bg-[var(--color-sage-dark)] focus-visible:outline-[var(--color-sage)] disabled:opacity-50 disabled:cursor-not-allowed',
    secondary:
      'border-2 border-[var(--color-sage)] text-[var(--color-sage)] hover:bg-[var(--color-sage-light)] focus-visible:outline-[var(--color-sage)] disabled:opacity-50 disabled:cursor-not-allowed',
    ghost:
      'text-[var(--color-sage)] hover:bg-[var(--color-sage-light)] focus-visible:outline-[var(--color-sage)] disabled:opacity-50 disabled:cursor-not-allowed',
  }

  const sizes = {
    sm: 'text-sm px-4 py-2',
    md: 'text-base px-6 py-3',
    lg: 'text-lg px-8 py-4',
  }

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  )
}
