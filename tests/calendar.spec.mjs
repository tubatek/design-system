import '../scripts/verify-calendar.mjs'
import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { calendarDay, today } from '../apps/lab/calendar.ts'
import { createHash } from 'node:crypto'
import { formatCalendarDay, formatCalendarInstant } from '../apps/lab/vendor/calendar/index.ts'
import { palettes } from '../packages/theme/index.ts'

test('adapter isolates synthetic provider output and handles missing evidence', () => {
  const input = { date: '2026-02-17', locale: 'vi-VN', timeZone: 'Asia/Ho_Chi_Minh' }
  const fixture = {
    date: input.date, label: 'Synthetic transport fixture',
    lunar: { day: 9, month: 4, year: 2026, isLeapMonth: true }
  }
  let received
  expect(calendarDay({ ...input, extra: 1 }, request => {
    received = request
    return { ...fixture, extra: 2 }
  })).toEqual(fixture)
  expect(received).toEqual(input)
  expect(calendarDay(input)).toBeNull()
  expect(calendarDay(input, () => { throw new RangeError() })).toBeNull()
  for (const bad of [{ date: '2026-02-16' }, { label: '' }, { lunar: null },
    ...[{ day: 31 }, { month: 0 }, { year: -42 }, { isLeapMonth: 1 }]
      .map(fields => ({ lunar: { ...fixture.lunar, ...fields } }))]) {
    expect(calendarDay(input, () => ({ ...fixture, ...bad }))).toBeNull()
  }
})

test('civil dates at UTC+7 midnight and across Pacific gap and fold', () => {
  const vn = 'Asia/Ho_Chi_Minh'
  const west = 'America/Los_Angeles'
  for (const [zone, instant, date] of [
    [vn, '2026-02-16T16:59:59Z', '2026-02-16'],
    [vn, '2026-02-16T17:00:00Z', '2026-02-17'],
    [west, '2026-03-08T07:59:59Z', '2026-03-07'],
    [west, '2026-03-08T08:00:00Z', '2026-03-08'],
    [west, '2026-03-08T09:59:59Z', '2026-03-08'],
    [west, '2026-03-08T10:00:00Z', '2026-03-08'],
    [west, '2026-11-01T08:30:00Z', '2026-11-01'],
    [west, '2026-11-01T09:30:00Z', '2026-11-01']
  ]) {
    expect(today(zone, new Date(instant))).toBe(date)
    expect(formatCalendarInstant({
      timeZone: zone, locale: 'vi-VN', epochMilliseconds: Date.parse(instant)
    }).date).toBe(date)
  }
})

test('keyboard, locale, zone and optional lunar data', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-02-16T17:00:00Z'))
  await page.goto('/#calendar')
  const grid = page.getByRole('table')
  const active = grid.locator('[tabindex="0"]')
  await expect(active).toHaveAccessibleName(/17.*2026/)
  await active.focus()
  for (const [key, day] of [['ArrowRight',18], ['Home',16], ['End',22], ['ArrowDown',1], ['PageUp',1], ['ArrowLeft',31], ['PageDown',28]]) {
    await page.keyboard.press(key)
    await expect(active).toBeFocused()
    await expect(active).toHaveText(String(day))
  }
  const date = page.locator('.calendar-demo time')
  await expect(date).toHaveText('2026-02-17')
  await page.keyboard.press('Enter')
  await expect(date).toHaveText('2026-02-28')
  await page.getByLabel('Time zone').selectOption('America/Los_Angeles')
  await page.getByLabel('Date locale').selectOption('en-US')
  await expect(date).toHaveText('2026-02-28')
  await expect(grid).toHaveAccessibleName('February 2026')
  await page.getByText('Today', { exact: true }).click()
  await expect(date).toHaveText('2026-02-16')
  await page.getByLabel('Time zone').selectOption('Asia/Ho_Chi_Minh')
  await page.getByText('Today', { exact: true }).click()
  await expect(date).toHaveText('2026-02-17')
  await page.getByLabel('Show lunar date').check()
  const status = page.locator('.calendar-demo [role=status]')
  await expect(status).toContainText('day 1, month 1, year 2026')
  await page.getByLabel('Time zone').selectOption('America/Los_Angeles')
  await page.getByLabel('Date locale').selectOption('vi-VN')
  await expect(status).toContainText('day 1, month 1, year 2026')
  await expect(date).toHaveText('2026-02-17')
  await page.locator('.calendar-demo summary').click()
  await expect(page.locator('.calendar-demo details')).toContainText('Astronomy Engine')
  await expect(page.locator('.calendar-demo details')).toContainText('Apache License')
  await page.goto('/#forms')
  await expect(grid).toHaveCount(0)
  await page.goto('/#calendar')
  await expect(page.getByLabel('Show lunar date')).not.toBeChecked()
  await expect(page.getByLabel('Date locale')).toHaveValue('vi-VN')
})

test.describe('mobile', () => {
  test.use({ hasTouch: true, viewport: { width: 320, height: 740 } })
  test('Vietnamese RTL touch and focus', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('tt-dir', 'rtl')
      localStorage.setItem('tt-lang', 'vi')
    })
    await page.goto('/#calendar')
    await page.getByRole('heading', { name: 'Lịch', exact: true }).waitFor()
    const day = page.locator('.calendar-demo td button[tabindex="0"]')
    await day.tap()
    await day.focus()
    await page.keyboard.press('ArrowLeft')
    await expect(day).toHaveText('18')
    await page.keyboard.press('Space')
    await expect(day).toHaveAttribute('aria-pressed', 'true')
    await page.getByRole('button', { name: 'Tháng sau' }).tap()
    await page.locator('.calendar-demo td button').first().tap()
    await expect(page.locator('.calendar-demo time')).toHaveText('2026-03-01')
    await page.getByLabel('Hiện ngày âm lịch').check()
    const status = page.locator('.calendar-demo [role=status]')
    await page.clock.setFixedTime(new Date('2025-07-25T00:00:00Z'))
    await page.getByText('Hôm nay', { exact: true }).tap()
    await expect(status).toContainText('ngày 1, tháng 6 nhuận, năm 2025')
    await page.getByRole('button', { name: 'Tháng trước' }).tap()
    await day.tap()
    await expect(status).toContainText('ngày 1, tháng 6, năm 2025')
    await page.clock.setFixedTime(new Date('2031-01-01T00:00:00Z'))
    await page.getByText('Hôm nay', { exact: true }).tap()
    await expect(status).toContainText('2031-01-01')
    await expect(status).toContainText('2000–2030')
    await day.focus()
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('Enter')
    await expect(status).toContainText('2030-12-31')
    await expect(status).toContainText('Âm lịch Việt Nam')
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  })
})

test('selected day follows all eight Lab palettes in light and dark', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'Token and axe checks use Chromium')
  await page.goto('/#calendar')
  await page.getByLabel('Show lunar date').check()
  const selected = page.locator('.calendar-demo [aria-pressed=true]')
  await expect(page.locator('html')).toHaveAttribute('data-tt-palette', 'ocean-gold')
  expect(Object.keys(palettes)).toHaveLength(8)
  for (const mode of ['light', 'dark']) {
    if (mode === 'dark') await page.getByLabel('Switch theme').click()
    for (const title of Object.values(palettes)) {
      await page.getByRole('button', { name: 'Color palette' }).click()
      await page.getByRole('radio', { name: title }).check()
      await page.keyboard.press('Escape')
      const [action, accent] = await selected.evaluate(el => {
        const style = getComputedStyle(el)
        return ['action', 'accent'].map(key => {
          const hex = style.getPropertyValue('--tt-' + key).trim()
          return 'rgb(' + hex.slice(1).match(/../g).map(x => parseInt(x, 16)).join(', ') + ')'
        })
      })
      await expect(page.locator('.calendar-demo [role=status]')).toContainText('day 1, month 1, year 2026')
      await expect(selected).toHaveCSS('background-color', action)
      await expect(selected).toHaveCSS('box-shadow', new RegExp(accent.replace(/[()]/g, '.')))
    }
    const audit = await new AxeBuilder({ page }).include('.calendar-demo').analyze()
    expect(audit.violations.map(v => v.id)).toEqual([])
  }
})

test('Vietnamese boundaries from the pinned evidence v2', () => {
  const request = { locale: 'vi-VN', timeZone: 'Asia/Ho_Chi_Minh' }
  for (const [date, day, month, year, isLeapMonth] of [
    ['2007-02-17', 1, 1, 2007, false], // One day before Chinese New Year
    ['2025-07-24', 30, 6, 2025, false],
    ['2025-07-25', 1, 6, 2025, true],
    ['2025-08-22', 29, 6, 2025, true],
    ['2025-08-23', 1, 7, 2025, false],
    ['2026-02-16', 29, 12, 2025, false],
    ['2026-02-17', 1, 1, 2026, false]
  ]) {
    expect(calendarDay({ ...request, date }, formatCalendarDay)?.lunar)
      .toEqual({ day, month, year, isLeapMonth })
  }
  for (const date of ['1999-12-31', '2031-01-01', '2026-02-29']) {
    expect(() => formatCalendarDay({ ...request, date })).toThrow(RangeError)
    expect(calendarDay({ ...request, date }, formatCalendarDay)).toBeNull()
  }
})

test('Lab adapter matches the independent DE421 digest for all supported dates', ({ browserName }) => {
  test.skip(browserName !== 'chromium', 'Run the Node comparison once')
  const digest = createHash('sha256')
  let count = 0, starts = 0, leaps = 0
  for (let ms = Date.UTC(2000, 0, 1); ms < Date.UTC(2031, 0, 1); ms += 86400000) {
    const date = new Date(ms).toISOString().slice(0, 10)
    const result = calendarDay({ date, locale: 'vi-VN', timeZone: 'Asia/Ho_Chi_Minh' }, formatCalendarDay)
    if (!result) throw new Error(date)
    const { year, month, day, isLeapMonth } = result.lunar
    digest.update([result.date, year, month, day, Number(isLeapMonth)].join(',') + '\n')
    count++
    if (day === 1) {
      starts++
      if (isLeapMonth) leaps++
    }
  }
  expect([count, starts, leaps]).toEqual([11323, 384, 11])
  expect(digest.digest('hex')).toBe('5ea92b7b39d62df59ad881983840cde2b82557aee74c51a1d3b83e0c2be62a14')
})
