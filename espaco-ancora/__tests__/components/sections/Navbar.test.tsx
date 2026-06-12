import { describe, it, expect } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Navbar from '@/components/sections/Navbar'

describe('<Navbar />', () => {
  it('renderiza o nome da psicóloga', () => {
    render(<Navbar />)
    expect(screen.getByText('Espaço Âncora')).toBeInTheDocument()
  })

  it('renderiza todos os 5 links de navegação no desktop', () => {
    render(<Navbar />)
    const links = screen.getAllByRole('link')
    const navLabels = links.map((l) => l.textContent)
    expect(navLabels).toContain('Sobre')
    expect(navLabels).toContain('Serviços')
    expect(navLabels).toContain('Como Funciona')
    expect(navLabels).toContain('Depoimentos')
    expect(navLabels).toContain('Contato')
  })

  it('renderiza o botão de agendar consulta', () => {
    render(<Navbar />)
    const consultaLinks = screen.getAllByRole('link', { name: /agendar consulta/i })
    expect(consultaLinks.length).toBeGreaterThan(0)
  })

  it('abre o menu mobile ao clicar no hamburguer', async () => {
    const user = userEvent.setup()
    render(<Navbar />)
    const menuBtn = screen.getByRole('button', { name: /abrir menu/i })
    await user.click(menuBtn)
    expect(screen.getByRole('dialog', { name: /menu de navegação/i })).toBeInTheDocument()
  })

  it('fecha o menu mobile ao clicar no botão fechar', async () => {
    const user = userEvent.setup()
    render(<Navbar />)
    await user.click(screen.getByRole('button', { name: /abrir menu/i }))
    await user.click(screen.getByRole('button', { name: /fechar menu/i }))
    await waitFor(
      () =>
        expect(screen.queryByRole('dialog', { name: /menu de navegação/i })).not.toBeInTheDocument(),
      { timeout: 2000 }
    )
  })

  it('fecha o menu mobile ao clicar em um link', async () => {
    const user = userEvent.setup()
    render(<Navbar />)
    await user.click(screen.getByRole('button', { name: /abrir menu/i }))
    const dialog = screen.getByRole('dialog', { name: /menu de navegação/i })
    const linkInDialog = dialog.querySelector('a')
    if (linkInDialog) await user.click(linkInDialog)
    await waitFor(
      () =>
        expect(screen.queryByRole('dialog', { name: /menu de navegação/i })).not.toBeInTheDocument(),
      { timeout: 2000 }
    )
  })
})
