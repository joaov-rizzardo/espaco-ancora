import { test, expect } from '@playwright/test'

test.describe('Testimonials Carousel', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForSelector('[aria-label="Depoimentos"]', { state: 'visible' })
  })

  test('carrossel está visível na página', async ({ page }) => {
    await expect(page.getByRole('region', { name: /depoimentos/i })).toBeVisible()
  })

  test('seta direita avança para próximo depoimento', async ({ page }) => {
    const nextBtn = page.getByRole('button', { name: /próximo depoimento/i })
    await nextBtn.click()
    await expect(page.getByText('Ricardo S.')).toBeVisible()
  })

  test('seta esquerda volta para depoimento anterior', async ({ page }) => {
    const nextBtn = page.getByRole('button', { name: /próximo depoimento/i })
    await nextBtn.click()
    const prevBtn = page.getByRole('button', { name: /depoimento anterior/i })
    await prevBtn.click()
    await expect(page.getByText('Ana Paula M.')).toBeVisible()
  })

  test('dots navegam diretamente', async ({ page }) => {
    const dots = page.getByRole('button', { name: /ir para depoimento/i })
    await dots.nth(1).click()
    await expect(page.getByText('Ricardo S.')).toBeVisible()
  })
})
