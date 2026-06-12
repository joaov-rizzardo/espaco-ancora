'use client'

import { useState, useEffect, type RefObject } from 'react'

interface UseIntersectionOptions {
  threshold?: number
  rootMargin?: string
  once?: boolean
}

export function useIntersection(
  ref: RefObject<Element | null>,
  options: UseIntersectionOptions = {}
): boolean {
  const { threshold = 0, rootMargin = '-80px', once = true } = options
  const [isIntersecting, setIsIntersecting] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntersecting(true)
          if (once) {
            observer.unobserve(element)
          }
        } else if (!once) {
          setIsIntersecting(false)
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [ref, threshold, rootMargin, once])

  return isIntersecting
}
