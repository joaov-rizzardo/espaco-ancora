import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useIntersection } from '@/hooks/useIntersection'

describe('useIntersection()', () => {
  let observerCallback: IntersectionObserverCallback
  let mockObserve: ReturnType<typeof vi.fn>
  let mockUnobserve: ReturnType<typeof vi.fn>
  let mockDisconnect: ReturnType<typeof vi.fn>

  beforeEach(() => {
    mockObserve = vi.fn()
    mockUnobserve = vi.fn()
    mockDisconnect = vi.fn()

    class MockIO {
      constructor(cb: IntersectionObserverCallback) {
        observerCallback = cb
      }
      observe = mockObserve
      unobserve = mockUnobserve
      disconnect = mockDisconnect
      takeRecords = vi.fn(() => [])
      readonly root = null
      readonly rootMargin = ''
      readonly thresholds: ReadonlyArray<number> = []
    }

    global.IntersectionObserver = MockIO as unknown as typeof IntersectionObserver
  })

  it('retorna false antes de entrar no viewport', () => {
    const ref = { current: document.createElement('div') }
    const { result } = renderHook(() => useIntersection(ref))
    expect(result.current).toBe(false)
  })

  it('retorna true quando o elemento entra no viewport', () => {
    const ref = { current: document.createElement('div') }
    const { result } = renderHook(() => useIntersection(ref))

    act(() => {
      observerCallback(
        [{ isIntersecting: true } as IntersectionObserverEntry],
        {} as IntersectionObserver
      )
    })

    expect(result.current).toBe(true)
  })

  it('não dispara novamente se once=true (permanece true)', () => {
    const ref = { current: document.createElement('div') }
    const { result } = renderHook(() => useIntersection(ref, { once: true }))

    act(() => {
      observerCallback(
        [{ isIntersecting: true } as IntersectionObserverEntry],
        {} as IntersectionObserver
      )
    })

    expect(result.current).toBe(true)
    expect(mockUnobserve).toHaveBeenCalled()
  })

  it('chama observe no elemento ref', () => {
    const element = document.createElement('div')
    const ref = { current: element }
    renderHook(() => useIntersection(ref))
    expect(mockObserve).toHaveBeenCalledWith(element)
  })
})
