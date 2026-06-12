import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, waitFor, fireEvent, act } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ContactSection from '@/components/sections/ContactSection'

describe('<ContactSection />', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('renderiza todos os campos do formulário', () => {
    render(<ContactSection />)
    expect(screen.getByLabelText(/nome completo/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/e-?mail/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/telefone/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/serviço/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/mensagem/i)).toBeInTheDocument()
  })

  it('exibe erro quando nome está vazio ao submeter', async () => {
    const user = userEvent.setup()
    render(<ContactSection />)
    await user.click(screen.getByRole('button', { name: /enviar mensagem/i }))
    await waitFor(() => {
      expect(screen.getByText(/nome muito curto/i)).toBeInTheDocument()
    })
  })

  it('exibe erro quando email é inválido', async () => {
    const user = userEvent.setup()
    render(<ContactSection />)
    await user.type(screen.getByLabelText(/nome completo/i), 'João Silva')
    await user.type(screen.getByLabelText(/e-?mail/i), 'nao-e-email')
    await user.click(screen.getByRole('button', { name: /enviar mensagem/i }))
    await waitFor(() => {
      expect(screen.getByText(/email inválido/i)).toBeInTheDocument()
    })
  })

  it('exibe erro quando telefone tem menos de 10 dígitos', async () => {
    const user = userEvent.setup()
    render(<ContactSection />)
    await user.type(screen.getByLabelText(/nome completo/i), 'João Silva')
    await user.type(screen.getByLabelText(/e-?mail/i), 'joao@email.com')
    await user.type(screen.getByLabelText(/telefone/i), '1234')
    await user.click(screen.getByRole('button', { name: /enviar mensagem/i }))
    await waitFor(() => {
      expect(screen.getByText(/telefone inválido/i)).toBeInTheDocument()
    })
  })

  it('exibe erro quando mensagem tem menos de 20 caracteres', async () => {
    const user = userEvent.setup()
    render(<ContactSection />)
    await user.type(screen.getByLabelText(/nome completo/i), 'João Silva')
    await user.type(screen.getByLabelText(/e-?mail/i), 'joao@email.com')
    await user.type(screen.getByLabelText(/telefone/i), '11987654321')
    await user.type(screen.getByLabelText(/mensagem/i), 'Curta')
    await user.click(screen.getByRole('button', { name: /enviar mensagem/i }))
    await waitFor(() => {
      expect(screen.getByText(/mensagem muito curta/i)).toBeInTheDocument()
    })
  })

  it('exibe spinner no botão e toast de sucesso após envio válido', async () => {
    render(<ContactSection />)

    fireEvent.change(screen.getByLabelText(/nome completo/i), { target: { value: 'João Silva' } })
    fireEvent.change(screen.getByLabelText(/e-?mail/i), { target: { value: 'joao@email.com' } })
    fireEvent.change(screen.getByLabelText(/telefone/i), { target: { value: '11987654321' } })
    fireEvent.change(screen.getByLabelText(/serviço/i), { target: { value: 'Psicoterapia Individual' } })
    fireEvent.change(screen.getByLabelText(/mensagem/i), { target: { value: 'Gostaria de saber mais sobre a terapia.' } })

    vi.useFakeTimers()
    const form = screen.getByRole('button', { name: /enviar mensagem/i }).closest('form')!
    await act(async () => { fireEvent.submit(form) })

    // spinner appears (button disabled during submitting state)
    await act(async () => { vi.advanceTimersByTime(100) })
    expect(screen.getByRole('button', { name: /enviar mensagem/i })).toBeDisabled()

    // advance past the 1500ms submit delay
    await act(async () => { vi.advanceTimersByTime(1600) })
    expect(screen.getByRole('alert')).toBeInTheDocument()
  })
})
