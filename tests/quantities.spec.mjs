import '../scripts/verify-quantities.mjs'
import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { palettes } from '../packages/theme/index.ts'

test('keyboard, exact strings, locale and missing conversion facts', async ({ page }) => {
  await page.goto('/#quantities')
  const qty = page.getByLabel('Quantity', { exact: true })
  const amount = page.getByLabel('Amount', { exact: true })
  const conversion = page.locator('#quantity-result')
  const minor = page.locator('#money-result')
  await expect(conversion.locator('bdi')).toHaveText('1250')
  await expect(minor.locator('bdi')).toHaveText('120')
  await qty.focus()
  for (const label of ['From', 'To', 'Amount', 'Currency']) {
    await page.keyboard.press('Tab')
    await expect(page.getByRole(label === 'Amount' ? 'textbox' : 'combobox', { name: label, exact: true })).toBeFocused()
  }
  await amount.fill('1.201')
  await expect(minor).toContainText('No rounding')
  await expect(minor.locator('bdi')).toHaveCount(0)
  await page.getByRole('combobox', { name: 'Currency', exact: true }).selectOption('KWD')
  await expect(minor.locator('bdi')).toHaveText('1201')
  await page.getByRole('combobox', { name: 'Currency', exact: true }).selectOption('USD')
  await amount.fill('9007199254740993.01')
  await qty.fill('1,25')
  await expect(qty).toHaveAttribute('aria-invalid', 'true')
  await expect(conversion.locator('bdi')).toHaveCount(0)
  await qty.fill('-1.25001')
  await page.getByRole('combobox', { name: 'To', exact: true }).selectOption('L')
  await expect(conversion).toContainText('same dimension')
  await page.getByRole('combobox', { name: 'From', exact: true }).selectOption('case')
  await page.getByRole('combobox', { name: 'To', exact: true }).selectOption('each')
  await expect(conversion).toContainText('Missing pack size')
  await expect(conversion.locator('bdi')).toHaveCount(0)
  await page.getByRole('combobox', { name: 'From', exact: true }).selectOption('kg')
  await page.getByRole('combobox', { name: 'To', exact: true }).selectOption('g')
  await expect(conversion.locator('strong')).toHaveText('-1,250.01 g')
  await page.getByRole('button', { name: /Tiếng Việt/ }).click()
  await expect(conversion.locator('strong')).toHaveText('-1.250,01 g')
  await expect(conversion.locator('bdi')).toHaveText('-1250.01')
  await expect(minor.locator('bdi')).toHaveText('900719925474099301')
  await expect(page.getByLabel('Số tiền')).toHaveValue('9007199254740993.01')
  await expect(page.getByLabel('Số lượng')).toHaveValue('-1.25001')
})

test.describe('touch', () => {
  test.use({ hasTouch: true, viewport: { width: 320, height: 740 } })
  test('RTL and long results', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('tt-dir', 'rtl'))
    await page.goto('/#quantities')
    await expect(page.locator('html')).toHaveAttribute('dir','rtl')
    const field = page.getByLabel('Quantity', { exact: true })
    await field.tap()
    await field.fill('9'.repeat(128))
    await expect(page.locator('#quantity-result bdi')).toHaveText('9'.repeat(128) + '000')
    await page.getByLabel('Amount').fill('8'.repeat(128))
    await expect(page.locator('#money-result bdi')).toHaveText('8'.repeat(128) + '00')
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  })
})
test('all palettes in both modes', async ({ page }) => {
  test.setTimeout(120000)
  await page.goto('/#quantities')
  await expect(page.locator('html')).toHaveAttribute('data-tt-palette', 'ocean-gold')
  expect(Object.keys(palettes)).toHaveLength(8)
  for (const mode of ['light', 'dark']) {
    if (mode === 'dark') await page.getByLabel('Switch theme').click()
    await expect(page.locator('html')).toHaveAttribute('data-tt-theme', mode)
    for (const [id, title] of Object.entries(palettes)) {
      await page.getByRole('button', { name: 'Color palette' }).click()
      await page.getByRole('radio', { name: title }).check()
      await page.keyboard.press('Escape')
      await expect(page.locator('html')).toHaveAttribute('data-tt-palette', id)
      await expect(page.locator('#quantity-result strong')).toHaveText('1,250 g')
      const result = page.locator('#quantity-result')
      const accent = await result.evaluate(el => getComputedStyle(el).getPropertyValue('--tt-accent').trim())
      const rgb = accent.slice(1).match(/../g).map(pair => parseInt(pair, 16)).join(', ')
      await expect(result).toHaveCSS('border-inline-start-color', 'rgb(' + rgb + ')')

      const audit = await new AxeBuilder({ page }).include('.quantities-demo').analyze()
      expect(audit.violations.map(v => [v.id, v.nodes.map(n => n.failureSummary)])).toEqual([])
    }
  }
})
test('zero, invalid input and recovery preserve contract limits', async ({ page }) => {
  await page.goto('/#quantities')
  const qty = page.getByLabel('Quantity', { exact: true })
  const amount = page.getByLabel('Amount', { exact: true })
  for (const [field, result] of [[qty, '#quantity-result'], [amount, '#money-result']]) {
    const raw = page.locator(result + ' bdi')
    for (const value of ['', '9'.repeat(129), '1e2', ' 0']) {
      await field.fill(value)
      await expect(field).toHaveAttribute('aria-invalid', 'true')
      await expect(raw).toHaveCount(0)
      await field.fill('-0.00')
      await expect(field).toHaveAttribute('aria-invalid', 'false')
      await expect(raw).toHaveText('0')
    }
  }
  await page.getByRole('combobox', { name: 'From' }).selectOption('g')
  await page.getByRole('combobox', { name: 'To', exact: true }).selectOption('kg')
  await qty.fill('-1')
  await expect(page.locator('#quantity-result bdi')).toHaveText('-0.001')
  for (const currency of ['JPY', 'VND']) {
    await page.getByRole('combobox', { name: 'Currency' }).selectOption(currency)
    await amount.fill('1.01')
    await expect(page.locator('#money-result')).toContainText('No rounding')
    await amount.fill('1.00')
    await expect(page.locator('#money-result bdi')).toHaveText('1')
  }
  await page.locator('.quantities-demo summary').press('Enter')
  await expect(page.locator('.quantities-demo pre')).toContainText('END OF TERMS AND CONDITIONS')
})
