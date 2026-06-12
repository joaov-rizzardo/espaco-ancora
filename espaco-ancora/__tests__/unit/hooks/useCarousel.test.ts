import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useCarousel } from '@/hooks/useCarousel'

describe('useCarousel()', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('começa no índice 0', () => {
    const { result } = renderHook(() => useCarousel(4))
    expect(result.current.current).toBe(0)
  })

  it('avança para o próximo item', () => {
    const { result } = renderHook(() => useCarousel(4))
    act(() => result.current.next())
    expect(result.current.current).toBe(1)
  })

  it('volta para o item anterior', () => {
    const { result } = renderHook(() => useCarousel(4))
    act(() => result.current.next())
    act(() => result.current.prev())
    expect(result.current.current).toBe(0)
  })

  it('faz loop do último para o primeiro', () => {
    const { result } = renderHook(() => useCarousel(3))
    act(() => result.current.next())
    act(() => result.current.next())
    act(() => result.current.next())
    expect(result.current.current).toBe(0)
  })

  it('faz loop do primeiro para o último', () => {
    const { result } = renderHook(() => useCarousel(3))
    act(() => result.current.prev())
    expect(result.current.current).toBe(2)
  })

  it('navega para índice específico com goTo()', () => {
    const { result } = renderHook(() => useCarousel(4))
    act(() => result.current.goTo(3))
    expect(result.current.current).toBe(3)
  })

  it('autoplay avança o índice após o intervalo', () => {
    const { result } = renderHook(() => useCarousel(4, { autoplay: true, interval: 1000 }))
    expect(result.current.current).toBe(0)
    act(() => vi.advanceTimersByTime(1000))
    expect(result.current.current).toBe(1)
  })

  it('pausar interrompe o autoplay', () => {
    const { result } = renderHook(() => useCarousel(4, { autoplay: true, interval: 1000 }))
    act(() => result.current.pause())
    act(() => vi.advanceTimersByTime(2000))
    expect(result.current.current).toBe(0)
  })

  it('retomar reinicia o autoplay', () => {
    const { result } = renderHook(() => useCarousel(4, { autoplay: true, interval: 1000 }))
    act(() => result.current.pause())
    act(() => result.current.resume())
    act(() => vi.advanceTimersByTime(1000))
    expect(result.current.current).toBe(1)
  })
})
