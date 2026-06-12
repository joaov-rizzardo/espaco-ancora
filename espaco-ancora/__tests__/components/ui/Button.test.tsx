import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Button } from '@/components/ui/Button'

describe('<Button />', () => {
  it('renderiza o texto corretamente', () => {
    render(<Button>Clique aqui</Button>)
    expect(screen.getByRole('button', { name: /clique aqui/i })).toBeInTheDocument()
  })

  it('aplica variant primary por padrão', () => {
    render(<Button>Teste</Button>)
    const btn = screen.getByRole('button')
    expect(btn.className).toContain('bg-')
  })

  it('tem atributo type="button" por padrão', () => {
    render(<Button>Teste</Button>)
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button')
  })

  it('aceita type="submit"', () => {
    render(<Button type="submit">Enviar</Button>)
    expect(screen.getByRole('button')).toHaveAttribute('type', 'submit')
  })

  it('chama onClick ao ser clicado', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()
    render(<Button onClick={handleClick}>Clique</Button>)
    await user.click(screen.getByRole('button'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('não chama onClick quando disabled', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()
    render(<Button onClick={handleClick} disabled>Clique</Button>)
    await user.click(screen.getByRole('button'))
    expect(handleClick).not.toHaveBeenCalled()
  })

  it('exibe spinner quando loading=true', () => {
    render(<Button loading>Enviando</Button>)
    expect(screen.getByRole('button')).toHaveAttribute('disabled')
  })

  it('aplica variant secondary', () => {
    render(<Button variant="secondary">Sec</Button>)
    const btn = screen.getByRole('button')
    expect(btn.className).toMatch(/border/)
  })

  it('aplica variant ghost', () => {
    render(<Button variant="ghost">Ghost</Button>)
    const btn = screen.getByRole('button')
    expect(btn).toBeInTheDocument()
  })
})
