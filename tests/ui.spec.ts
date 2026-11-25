import { test, expect } from '@playwright/test'
import { sourceIndex, sourceByRecord, entryHref } from '../src/wiki/navigation'
import { suppliers } from '../src/suppliers'

test('shared search opens references and browser history remains usable', async ({ page }) => {
  await page.goto('/underwater-hockey-atlas/#/atlas')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  const search = page.getByRole('textbox', { name: 'Search atlas and wiki' })
  await search.fill('equipment')
  await search.press('Enter')
  await expect(page).toHaveURL(/#\/atlas\/search\?q=equipment/)
  const article = page.locator('main a[href^="#/atlas/wiki/"]').first()
  await expect(article).toBeVisible()
  await article.click()
  await expect(page).toHaveURL(/#\/atlas\/wiki\//)
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await page.goBack()
  await expect(page).toHaveURL(/#\/atlas\/search\?q=equipment/)
  await page.locator('main a[href^="#/atlas/wiki/"]').first().click()
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await page.goBack()
  await expect(page).toHaveURL(/#\/atlas\/search\?q=equipment/)
})

test('resources expose functional filters and source links', async ({ page }) => {
  await page.goto('/underwater-hockey-atlas/#/atlas/resources')
  const cards = page.locator('.wk-card[data-source]')
  await expect(cards).toHaveCount(241)
  for (const [label, key] of [['Wiki category','category'], ['Reading status','status'], ['Source language','language'], ['Source collection','catalogs'], ['Source authority','authorities']] as const) {
    const filter = page.getByRole('combobox', {name:label})
    const selected = await filter.selectOption({index:1})
    const expected = sourceIndex.filter(s => Array.isArray(s[key]) ? (s[key] as string[]).includes(selected[0]) : s[key] === selected[0])
    await expect(cards).toHaveCount(expected.length)
    await filter.selectOption('')
  }
  expect(await cards.evaluateAll(els => els.every(el => el.getAttribute('href')?.startsWith('#/atlas/wiki/source/')))).toBe(true)
  await expect(page.locator('main a[href^="https://"]')).toHaveCount(0)
  await page.getByRole('textbox', {name:'Find a source'}).fill('definitely-no-resource-zzzz')
  await expect(page.getByText('No source pages match these filters.')).toBeVisible()
  await page.getByRole('button',{name:'Clear source filters'}).click()
  await expect(cards).toHaveCount(sourceIndex.length)
})

test('all sections support repeat navigation without overflow', async ({ page }, testInfo) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  for (const route of ['atlas', 'atlas/wiki', 'atlas/world', 'atlas/resources', 'atlas/suppliers', '', 'join', 'team', 'gallery', 'about', 'atlas']) {
    await page.goto(`/underwater-hockey-atlas/#/${route}`)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    const aside = page.locator('main aside')
    if (await aside.count()) {
      const asideBox = await aside.boundingBox()
      const footerBox = await page.locator('footer').boundingBox()
      expect(asideBox!.y + asideBox!.height).toBeLessThanOrEqual(footerBox!.y)
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true)
    await page.screenshot({ path: `test-results/${route.replace('/', '-') || 'club'}-${testInfo.project.name}.png`, fullPage: ['atlas', '', 'atlas/suppliers'].includes(route) })
  }
  expect(errors).toEqual([])
})

test('world map and list controls switch presentation', async ({ page }) => {
  await page.goto('/underwater-hockey-atlas/#/atlas/world')
  await page.getByRole('button', { name: 'List', exact: true }).click()
  await expect(page.locator('.map-panel')).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'List', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('button', { name: 'Map', exact: true }).click()
  await expect(page.locator('.map-panel')).toBeVisible()
  await page.getByRole('textbox', { name: 'Search places', exact: true }).fill('zzzz-no-place')
  await expect(page.getByText('No matching places. Try a country or community name.')).toBeVisible()
})

test('wiki category controls and article links resolve', async ({ page }) => {
  await page.goto('/underwater-hockey-atlas/#/atlas/wiki')
  const category = page.locator('.chips button').nth(1)
  const name = await category.textContent()
  await category.click()
  const labels = await page.locator('.article-card > small').allTextContents()
  expect(labels.length).toBeGreaterThan(0)
  expect(labels.every(label => label === name)).toBe(true)
  await page.getByRole('button', { name: 'All', exact: true }).click()
  const links = await page.locator('.article-card').evaluateAll(elements => elements.map(element => element.getAttribute('href')))
  for (const href of links) {
    await page.goto(`/underwater-hockey-atlas/${href}`)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Article not found' })).toHaveCount(0)
    await expect(page.getByRole('heading', { name: 'Sources & further reading' })).toBeVisible()
  }
})

test('keyboard can reach navigation and open a page', async ({ page }) => {
  await page.goto('/underwater-hockey-atlas/#/atlas')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  const wiki = page.locator('nav').getByRole('link', { name: 'Articles', exact: true })
  if (!(await wiki.isVisible())) await page.getByRole('button', { name: 'Browse wiki' }).click()
  await wiki.focus()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#\/atlas\/wiki$/)
  await expect(page.locator('main')).toBeFocused()
})


test('supplier directory filters and resets verified records', async ({ page }) => {
  test.skip(suppliers.length === 0, 'Verified supplier research has not been imported')
  await page.goto('/underwater-hockey-atlas/#/atlas/suppliers')
  const first = suppliers[0]
  const cards = page.locator('.supplier')
  await expect(cards.first().locator('.shipping-evidence')).toHaveText(first.shippingEvidence)
  await expect(cards.locator('.source-head')).toHaveText(suppliers.map(supplier => supplier.country))
  await expect(cards.getByRole('link')).toHaveText(suppliers.map(supplier => supplier.name))
  for (const supplier of suppliers) {
    await expect(cards.getByRole('link', { name: supplier.name, exact: true })).toHaveAttribute('href', entryHref(sourceByRecord.get('suppliers:suppliers:'+supplier.id)!.id))
  }
  await expect(cards.locator('details, .badge, a svg')).toHaveCount(0)
  await expect(cards.getByText(/^Checked \d{4}/)).toHaveCount(0)
  await expect(page.getByText('Supplier listings are a starting point')).toHaveCount(0)
  await page.getByLabel('Gear category', { exact: true }).selectOption(first.categories[0])
  await expect(page.locator('.supplier')).toHaveCount(suppliers.filter(supplier => supplier.categories.includes(first.categories[0])).length)
  await page.getByLabel('Supplier country', { exact: true }).selectOption(first.country)
  await expect(page.locator('.supplier')).toHaveCount(suppliers.filter(supplier => supplier.categories.includes(first.categories[0]) && supplier.country === first.country).length)
  await page.getByRole('button', { name: 'Reset filters', exact: true }).click()
  await expect(page.locator('.supplier')).toHaveCount(suppliers.length)
  await page.getByRole('textbox', { name: 'Search suppliers', exact: true }).fill('no-supplier-zzzz')
  await expect(page.locator('.supplier')).toHaveCount(0)
})

test('club is the home page and earlier atlas links still resolve', async ({ page }) => {
  await page.goto('/underwater-hockey-atlas/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Swim as one')
  await expect(page.locator('nav.subnav')).toHaveCount(0)
  await page.goto('/underwater-hockey-atlas/#/wiki/passing')
  await expect(page).toHaveURL(/#\/atlas\/wiki\/passing$/)
  await expect(page.getByRole('heading', { name: 'Article not found' })).toHaveCount(0)
  await expect(page.locator('#wiki-navigation a[aria-current]')).toHaveText('Articles')
  await page.goto('/underwater-hockey-atlas/#/club')
  await expect(page).toHaveURL(/#\/$/)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Swim as one')
})
