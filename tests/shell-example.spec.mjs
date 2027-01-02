import {test, expect} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const example = '/shell-example.html'

test.skip(({browserName}) => browserName !== 'chromium', 'Standalone keyboard and axe checks target Chromium')

async function expectFocusRing(locator) {
  await expect(locator).toBeFocused()
  await expect(locator).toHaveCSS('outline-style', 'solid')
  await expect(locator).toHaveCSS('outline-width', '2px')
}

async function expectAccessible(page) {
  const {violations} = await new AxeBuilder({page})
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  expect(violations.map(({id, nodes}) => ({id, targets: nodes.map(node => node.target)}))).toEqual([])
}

test('standalone entry has one main and the first Tab exposes its skip link', async ({page}) => {
  await page.goto('/#shell')
  await page.getByRole('link', {name: 'Open the standalone shell example'}).click()
  await expect(page).toHaveURL(/\/shell-example\.html$/)
  const main = page.getByRole('main', {name: 'Resource workspace'})
  await expect(page.getByRole('main')).toHaveCount(1)
  const skip = page.getByRole('link', {name: 'Skip to workspace content'})
  await expect(skip).toHaveCSS('clip-path', 'inset(50%)')
  await page.keyboard.press('Tab')
  await expectFocusRing(skip)
  await expect(skip).toHaveCSS('clip-path', 'none')
  await page.keyboard.press('Enter')
  await expectFocusRing(main)
})

test('desktop direction mirrors the sidebar and breadcrumb while deep links keep their context', async ({page}) => {
  await page.setViewportSize({width: 1024, height: 768})
  await page.goto(example + '#guide')
  const main = page.getByRole('main')
  const sidebar = page.getByRole('navigation', {name: 'Workspace navigation'})
  const breadcrumb = page.getByRole('navigation', {name: 'Breadcrumb'})
  await expect(main.getByRole('heading', {level: 1})).toHaveText('Starter guide')
  await expect(sidebar.getByRole('link', {name: 'Library'})).toHaveAttribute('aria-current', 'location')
  await expect(breadcrumb.locator('[aria-current="page"]')).toHaveText('Starter guide')
  expect((await sidebar.boundingBox()).x).toBeLessThan((await main.boundingBox()).x)
  await expectAccessible(page)

  const surface = page.locator('.tt-shell')
  const lightSurface = await surface.evaluate(element => getComputedStyle(element).backgroundColor)
  await page.getByRole('button', {name: 'Dark theme'}).click()
  await page.getByRole('button', {name: 'RTL layout'}).click()
  await expect(main).toHaveCSS('direction', 'rtl')
  await expect(surface).not.toHaveCSS('background-color', lightSurface)
  expect((await sidebar.boundingBox()).x).toBeGreaterThan((await main.boundingBox()).x)
  const separator = breadcrumb.locator('.tt-directional').first()
  await expect(separator).toHaveCSS('direction', 'rtl')
  await expect(separator).toHaveCSS('transform', 'none')
  await expectAccessible(page)

  await breadcrumb.getByRole('link', {name: 'Library'}).click()
  await expect(main.getByRole('heading', {level: 1})).toHaveText('Library')
  await page.goBack()
  await expect(main.getByRole('heading', {level: 1})).toHaveText('Starter guide')
})

for (const dark of [false, true]) {
  test(`at 320px the ${dark ? 'dark RTL' : 'light LTR'} menu reflows and supports keyboard navigation`, async ({page}) => {
    await page.setViewportSize({width: 320, height: 720})
    await page.goto(example)
    const shell = page.locator('.shell-example')
    const main = page.getByRole('main')
    const skip = page.getByRole('link', {name: 'Skip to workspace content'})
    const menu = page.getByRole('button', {name: 'Menu', exact: true})
    const theme = page.getByRole('button', {name: 'Dark theme'})
    const direction = page.getByRole('button', {name: 'RTL layout'})
    const workspace = page.getByRole('combobox', {name: 'Workspace'})

    await page.keyboard.press('Tab')
    await expectFocusRing(skip)
    await page.keyboard.press('Tab')
    await expectFocusRing(menu)
    await page.keyboard.press('Tab')
    await expectFocusRing(workspace)
    await page.keyboard.press('Tab')
    await expectFocusRing(theme)
    if (dark) {
      await page.keyboard.press('Space')
      await expect(theme).toHaveAttribute('aria-pressed', 'true')
    }
    await page.keyboard.press('Tab')
    await expectFocusRing(direction)
    if (dark) {
      await page.keyboard.press('Space')
      await expect(direction).toHaveAttribute('aria-pressed', 'true')
    }
    await expect(shell).toHaveAttribute('data-tt-theme', dark ? 'dark' : 'light')
    await expect(main).toHaveCSS('direction', dark ? 'rtl' : 'ltr')
    await expect(page.getByRole('navigation', {name: 'Workspace navigation'})).toHaveCount(0)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
    await expectAccessible(page)

    for (const control of [theme, workspace, menu]) {
      await page.keyboard.press('Shift+Tab')
      await expect(control).toBeFocused()
    }
    await page.keyboard.press('Enter')
    const dialog = page.getByRole('dialog', {name: 'Menu'})
    const close = dialog.getByRole('button', {name: 'Close menu'})
    const library = dialog.getByRole('link', {name: 'Library'})
    await expect(dialog).toBeVisible()
    await expect(menu).toHaveAttribute('aria-expanded', 'true')
    await expectFocusRing(close)
    await page.keyboard.press('Shift+Tab')
    await expectFocusRing(library)
    await page.keyboard.press('Tab')
    await expectFocusRing(close)
    const bounds = await dialog.boundingBox()
    expect(bounds.x).toBeGreaterThanOrEqual(0)
    expect(bounds.x + bounds.width).toBeLessThanOrEqual(320)
    await expectAccessible(page)

    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await expect(menu).toHaveAttribute('aria-expanded', 'false')
    await expectFocusRing(menu)
    await page.keyboard.press('Enter')
    await page.keyboard.press('Shift+Tab')
    await page.keyboard.press('Enter')
    await expect(dialog).toBeHidden()
    await expect(main.getByRole('heading', {level: 1})).toHaveText('Library')
    await expectFocusRing(main)
    await workspace.selectOption('sandbox')
    await expect(main.getByText('Sandbox', {exact: true})).toBeVisible()
  })
}

for (const rtl of [false, true]) {
  test(`menu dismissal restores visible focus after container changes in ${rtl ? 'RTL' : 'LTR'}`, async ({page}) => {
    await page.setViewportSize({width: 1024, height: 768})
    await page.goto(example + '#guide')
    if (rtl) {
      await page.getByRole('button', {name: 'Dark theme'}).click()
      await page.getByRole('button', {name: 'RTL layout'}).click()
    }
    const main = page.getByRole('main')
    await expect(main).toHaveCSS('direction', rtl ? 'rtl' : 'ltr')
    const trigger = page.locator('.tt-open')
    const dialog = page.getByRole('dialog', {name: 'Menu'})
    const resize = async width => {
      await page.locator('.tt-shell').evaluate((shell, width) => {
        shell.style.width = width + 'px'
      }, width)
      await expect(trigger).toBeVisible({visible: width === 320})
    }

    for (const action of ['Escape', 'close', 'return']) {
      await resize(320)
      await trigger.press('Enter')
      await page.keyboard.press('Shift+Tab')
      const library = dialog.getByRole('link', {name: 'Library'})
      await expectFocusRing(library)
      for (const width of [900, 320, 900]) {
        await resize(width)
        await expectFocusRing(library)
      }
      if (action === 'return') await resize(320)
      if (action === 'close') {
        await page.keyboard.press('Tab')
        await expectFocusRing(dialog.getByRole('button', {name: 'Close menu'}))
        await page.keyboard.press('Enter')
      } else {
        await page.keyboard.press('Escape')
      }
      await expect(dialog).toBeHidden()
      await expect(trigger).toHaveAttribute('aria-expanded', 'false')
      await expect(page).toHaveURL(/#guide$/)
      const target = action === 'return' ? trigger : main
      await expect(target).toBeInViewport()
      await expectFocusRing(target)
      await page.keyboard.press('Tab')
      await expect(action === 'return' ? page.getByRole('combobox') : main.getByRole('link').first()).toBeFocused()
    }
  })
}
