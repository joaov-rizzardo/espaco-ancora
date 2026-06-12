import { describe, it, expect } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FaqSection from '@/components/sections/FaqSection'

describe('<FaqSection />', () => {
  it('renderiza todas as 6 perguntas', () => {
    render(<FaqSection />)
    const buttons = screen.getAllByRole('button')
    expect(buttons).toHaveLength(6)
  })

  it('respostas começam ocultas', () => {
    render(<FaqSection />)
    expect(screen.queryByText(/consulta de acolhimento com duração/i)).not.toBeInTheDocument()
  })

  it('exibe a resposta ao clicar na pergunta', async () => {
    const user = userEvent.setup()
    render(<FaqSection />)
    await user.click(screen.getByRole('button', { name: /como funciona a primeira consulta/i }))
    expect(screen.getByText(/consulta de acolhimento com duração de 50 minutos/i)).toBeInTheDocument()
  })

  it('fecha a resposta ao clicar novamente', async () => {
    const user = userEvent.setup()
    render(<FaqSection />)
    const btn = screen.getByRole('button', { name: /como funciona a primeira consulta/i })
    await user.click(btn)
    await user.click(btn)
    expect(screen.queryByText(/consulta de acolhimento com duração de 50 minutos/i)).not.toBeInTheDocument()
  })

  it('fecha o item anterior ao abrir um novo', async () => {
    const user = userEvent.setup()
    render(<FaqSection />)
    await user.click(screen.getByRole('button', { name: /como funciona a primeira consulta/i }))
    expect(screen.getByText(/consulta de acolhimento com duração de 50 minutos/i)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /com que frequência acontecem as sessões/i }))
    await waitFor(
      () => expect(screen.queryByText(/consulta de acolhimento com duração de 50 minutos/i)).not.toBeInTheDocument(),
      { timeout: 2000 }
    )
    expect(screen.getByText(/sessões geralmente têm frequência semanal/i)).toBeInTheDocument()
  })
})
