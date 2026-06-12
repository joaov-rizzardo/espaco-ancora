'use client'

import { useEffect } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ToastProps {
  message: string
  variant: 'success' | 'error'
  onClose: () => void
  duration?: number
}

export function Toast({ message, variant, onClose, duration = 5000 }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, duration)
    return () => clearTimeout(timer)
  }, [onClose, duration])

  return (
    <div
      role="alert"
      className={cn(
        'fixed top-6 right-6 z-[9998] flex items-center gap-3 px-5 py-4 rounded-xl shadow-lg text-white max-w-sm',
        variant === 'success' ? 'bg-[var(--color-sage)]' : 'bg-red-500'
      )}
    >
      <p className="flex-1 text-sm font-sans">{message}</p>
      <button
        type="button"
        onClick={onClose}
        aria-label="Fechar notificação"
        className="flex-shrink-0 p-1 rounded hover:bg-white/20 transition-colors"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  )
}
