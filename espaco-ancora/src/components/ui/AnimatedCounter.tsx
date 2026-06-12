'use client'

import { useRef, useState, useEffect } from 'react'
import { useIntersection } from '@/hooks/useIntersection'

interface AnimatedCounterProps {
  value: number
  suffix?: string
  label: string
  duration?: number
}

export function AnimatedCounter({
  value,
  suffix = '',
  label,
  duration = 2000,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null)
  const hasEntered = useIntersection(ref, { once: true })
  const [display, setDisplay] = useState(0)
  const startedRef = useRef(false)

  useEffect(() => {
    if (!hasEntered || startedRef.current) return
    startedRef.current = true

    const startTime = performance.now()

    function easeOut(t: number) {
      return 1 - Math.pow(1 - t, 3)
    }

    function tick(now: number) {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      setDisplay(Math.round(easeOut(progress) * value))
      if (progress < 1) requestAnimationFrame(tick)
    }

    requestAnimationFrame(tick)
  }, [hasEntered, value, duration])

  return (
    <div ref={ref} className="text-center">
      <p className="font-playfair text-5xl font-semibold text-[var(--color-deep)] max-sm:text-4xl">
        {display}
        {suffix}
      </p>
      <p className="mt-2 text-sm text-[var(--color-muted)]">{label}</p>
    </div>
  )
}
