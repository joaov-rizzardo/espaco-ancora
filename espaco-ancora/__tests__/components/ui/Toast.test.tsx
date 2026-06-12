import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { fireEvent } from '@testing-library/react'
import { Toast } from '@/components/ui/Toast'

describe('<Toast />', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('renderiza a mensagem corretamente', () => {
    render(<Toast message="Mensagem enviada!" variant="success" onClose={vi.fn()} />)
    expect(screen.getByText('Mensagem enviada!')).toBeInTheDocument()
  })

  it('aplica variant success', () => {
    render(<Toast message="Sucesso" variant="success" onClose={vi.fn()} />)
    const toast = screen.getByRole('alert')
    expect(toast.className).toContain('bg-[var(--color-sage)]')
  })

  it('aplica variant error', () => {
    render(<Toast message="Erro" variant="error" onClose={vi.fn()} />)
    const toast = screen.getByRole('alert')
    expect(toast).toBeInTheDocument()
    expect(toast.className).toContain('bg-red-500')
  })

  it('chama onClose ao clicar no botão fechar', () => {
    const onClose = vi.fn()
    render(<Toast message="Teste" variant="success" onClose={onClose} />)
    fireEvent.click(screen.getByRole('button', { name: /fechar/i }))
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('chama onClose automaticamente após o timeout', () => {
    vi.useFakeTimers()
    const onClose = vi.fn()
    render(<Toast message="Auto" variant="success" onClose={onClose} duration={5000} />)
    vi.advanceTimersByTime(5100)
    expect(onClose).toHaveBeenCalledTimes(1)
  })
})
