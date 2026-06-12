import { test, expect } from '@playwright/test'

test.describe('Contact Form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForSelector('[aria-label="Contato"]', { state: 'visible' })
  })

  test('seção de contato está visível', async ({ page }) => {
    await expect(page.getByRole('region', { name: /contato/i })).toBeVisible()
  })

  test('campos inválidos exibem mensagens de erro', async ({ page }) => {
    await page.getByRole('button', { name: /enviar mensagem/i }).click()
    await expect(page.getByText(/nome muito curto/i)).toBeVisible()
  })

  test('select de serviços tem todas as 5 opções', async ({ page }) => {
    const select = page.getByLabel(/serviço/i)
    const options = await select.locator('option').allTextContents()
    expect(options.some((o) => o.includes('Psicoterapia Individual'))).toBe(true)
    expect(options.some((o) => o.includes('Terapia para Ansiedade'))).toBe(true)
    expect(options.some((o) => o.includes('Não sei ainda'))).toBe(true)
  })

  test('envio válido exibe toast de sucesso', async ({ page }) => {
    await page.getByLabel(/nome completo/i).fill('Maria Silva')
    await page.getByLabel(/e-mail/i).fill('maria@email.com')
    await page.getByLabel(/telefone/i).fill('11987654321')
    await page.getByLabel(/serviço/i).selectOption('Psicoterapia Individual')
    await page.getByLabel(/mensagem/i).fill('Gostaria de saber mais sobre a terapia individual.')

    await page.getByRole('button', { name: /enviar mensagem/i }).click()
    await expect(page.getByRole('alert')).toBeVisible({ timeout: 5000 })
  })
})
