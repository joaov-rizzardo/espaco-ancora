import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, act } from '@testing-library/react'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'

describe('<AnimatedCounter />', () => {
  let observerCallback: IntersectionObserverCallback

  beforeEach(() => {
    class MockIO {
      constructor(cb: IntersectionObserverCallback) {
        observerCallback = cb
      }
      observe = vi.fn()
      unobserve = vi.fn()
      disconnect = vi.fn()
      takeRecords = vi.fn(() => [])
      readonly root = null
      readonly rootMargin = ''
      readonly thresholds: ReadonlyArray<number> = []
    }
    global.IntersectionObserver = MockIO as unknown as typeof IntersectionObserver
  })

  it('renderiza 0 antes de entrar no viewport', () => {
    render(<AnimatedCounter value={500} label="Pacientes" />)
    expect(screen.getByText('0')).toBeInTheDocument()
  })

  it('renderiza o valor final quando IntersectionObserver dispara', () => {
    vi.useFakeTimers()
    render(<AnimatedCounter value={8} label="Anos" />)

    act(() => {
      observerCallback(
        [{ isIntersecting: true } as IntersectionObserverEntry],
        {} as IntersectionObserver
      )
    })
    act(() => vi.advanceTimersByTime(2100))

    expect(screen.getByText('8')).toBeInTheDocument()
    vi.useRealTimers()
  })

  it('renderiza o sufixo quando fornecido', () => {
    render(<AnimatedCounter value={98} suffix="%" label="Satisfação" />)
    expect(screen.getByText(/%/)).toBeInTheDocument()
  })

  it('renderiza o label', () => {
    render(<AnimatedCounter value={2} label="Modalidades" />)
    expect(screen.getByText('Modalidades')).toBeInTheDocument()
  })
})
