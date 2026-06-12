'use client'

import { useState, useEffect, useCallback, useRef } from 'react'

interface UseCarouselOptions {
  autoplay?: boolean
  interval?: number
}

interface UseCarouselReturn {
  current: number
  next: () => void
  prev: () => void
  goTo: (index: number) => void
  pause: () => void
  resume: () => void
  isPaused: boolean
}

export function useCarousel(
  count: number,
  options: UseCarouselOptions = {}
): UseCarouselReturn {
  const { autoplay = false, interval = 4000 } = options
  const [current, setCurrent] = useState(0)
  const [isPaused, setIsPaused] = useState(!autoplay)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % count)
  }, [count])

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + count) % count)
  }, [count])

  const goTo = useCallback((index: number) => {
    setCurrent(index)
  }, [])

  const pause = useCallback(() => {
    setIsPaused(true)
  }, [])

  const resume = useCallback(() => {
    setIsPaused(false)
  }, [])

  useEffect(() => {
    if (!autoplay || isPaused) {
      if (timerRef.current) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }
      return
    }

    timerRef.current = setInterval(next, interval)
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [autoplay, isPaused, interval, next])

  return { current, next, prev, goTo, pause, resume, isPaused }
}
