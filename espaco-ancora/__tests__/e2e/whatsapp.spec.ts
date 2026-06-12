import { test, expect } from '@playwright/test'

test.describe('WhatsApp Links', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('botão flutuante de WhatsApp está visível', async ({ page }) => {
    await expect(page.getByRole('link', { name: /falar pelo whatsapp/i })).toBeVisible()
  })

  test('botão flutuante aponta para o número correto', async ({ page }) => {
    const link = page.getByRole('link', { name: /falar pelo whatsapp/i })
    const href = await link.getAttribute('href')
    expect(href).toContain('wa.me/11987654321')
  })

  test('botão CTA da navbar aponta para WhatsApp', async ({ page }) => {
    const navLink = page.getByRole('link', { name: /agendar consulta/i }).first()
    const href = await navLink.getAttribute('href')
    expect(href).toContain('wa.me')
  })
})
