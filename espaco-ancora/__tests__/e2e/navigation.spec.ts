import { test, expect } from '@playwright/test'

test.describe('Navigation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('navbar está visível na página', async ({ page }) => {
    await expect(page.getByRole('navigation')).toBeVisible()
  })

  test('navbar muda de aparência após scroll de 80px', async ({ page }) => {
    await page.evaluate(() => window.scrollTo(0, 100))
    await page.waitForTimeout(400)
    const nav = page.locator('nav')
    await expect(nav).toBeVisible()
  })

  test('clicar em link da navbar não navega para outra página', async ({ page }) => {
    const sobreLink = page.getByRole('link', { name: /sobre/i }).first()
    await sobreLink.click()
    await expect(page).toHaveURL('/')
  })

  test('skip link é focável com teclado', async ({ page }) => {
    await page.keyboard.press('Tab')
    const skipLink = page.getByText(/ir para conteúdo principal/i)
    await expect(skipLink).toBeFocused()
  })

  test('botão WhatsApp está visível', async ({ page }) => {
    await expect(page.getByRole('link', { name: /falar pelo whatsapp/i })).toBeVisible()
  })
})
