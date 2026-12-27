import { expect, test } from '@playwright/test'

test('home page loads and has no horizontal overflow', async ({ page }) => {
  const pageErrors: string[] = []
  page.on('pageerror', error => pageErrors.push(error.message))

  const response = await page.goto('/')
  expect(response, 'The browser should receive a document response').not.toBeNull()
  expect(response!.status(), 'The home page should not return an HTTP error').toBeLessThan(400)

  await expect(page.locator('body')).toBeVisible()

  const dimensions = await page.evaluate(() => ({
    viewportWidth: document.documentElement.clientWidth,
    documentWidth: document.documentElement.scrollWidth,
  }))

  expect(
    dimensions.documentWidth,
    `Horizontal overflow: document is ${dimensions.documentWidth}px wide while viewport is ${dimensions.viewportWidth}px`,
  ).toBeLessThanOrEqual(dimensions.viewportWidth + 1)

  expect(pageErrors, 'The page should not throw uncaught JavaScript errors').toEqual([])
})

test('visible images load successfully', async ({ page }) => {
  await page.goto('/')
  const images = page.locator('img:visible')
  const count = await images.count()

  for (let index = 0; index < count; index += 1) {
    const image = images.nth(index)
    await image.scrollIntoViewIfNeeded()
    const loaded = await image.evaluate((element: HTMLImageElement) => {
      if (!element.complete) return false
      return element.naturalWidth > 0
    })
    expect(loaded, `Visible image at index ${index} should load`).toBeTruthy()
  }
})

test('interactive controls have accessible names', async ({ page }) => {
  await page.goto('/')

  const unnamedButtons = await page.locator('button:visible').evaluateAll(buttons =>
    buttons
      .filter(button => {
        const label = button.getAttribute('aria-label') || button.textContent?.trim()
        const labelledBy = button.getAttribute('aria-labelledby')
        return !label && !labelledBy
      })
      .map(button => button.outerHTML.slice(0, 180)),
  )

  expect(
    unnamedButtons,
    `Visible buttons without accessible names: ${unnamedButtons.join(' | ')}`,
  ).toEqual([])
})
