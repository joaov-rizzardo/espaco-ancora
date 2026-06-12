import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TestimonialsSection from '@/components/sections/TestimonialsSection'

describe('<TestimonialsSection />', () => {
  it('renderiza o primeiro depoimento por padrão', () => {
    render(<TestimonialsSection />)
    expect(screen.getByText('Ana Paula M.')).toBeInTheDocument()
  })

  it('avança para o próximo ao clicar na seta direita', async () => {
    const user = userEvent.setup()
    render(<TestimonialsSection />)
    const nextBtn = screen.getByRole('button', { name: /próximo depoimento/i })
    await user.click(nextBtn)
    expect(screen.getByText('Ricardo S.')).toBeInTheDocument()
  })

  it('volta ao anterior ao clicar na seta esquerda', async () => {
    const user = userEvent.setup()
    render(<TestimonialsSection />)
    const nextBtn = screen.getByRole('button', { name: /próximo depoimento/i })
    await user.click(nextBtn)
    const prevBtn = screen.getByRole('button', { name: /depoimento anterior/i })
    await user.click(prevBtn)
    expect(screen.getByText('Ana Paula M.')).toBeInTheDocument()
  })

  it('navega diretamente ao clicar em um dot', async () => {
    const user = userEvent.setup()
    render(<TestimonialsSection />)
    const dots = screen.getAllByRole('button', { name: /ir para depoimento/i })
    await user.click(dots[2])
    expect(screen.getByText('Fernanda L.')).toBeInTheDocument()
  })

  it('exibe o número correto de dots (4)', () => {
    render(<TestimonialsSection />)
    const dots = screen.getAllByRole('button', { name: /ir para depoimento/i })
    expect(dots).toHaveLength(4)
  })
})
