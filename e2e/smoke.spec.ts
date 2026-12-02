import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const ROUTES: { path: string; heading: RegExp }[] = [
  { path: '#/', heading: /only one door/ },
  { path: '#/courtroom', heading: /sued over food rules/ },
  { path: '#/explorer', heading: /\w/ },
  { path: '#/matrix', heading: /\w/ },
  { path: '#/records', heading: /\w/ },
  { path: '#/firm/coca-cola-system', heading: /Coca-Cola system/ },
  { path: '#/firm/podravka', heading: /Podravka/ },
  { path: '#/body/ebrd', heading: /EBRD/ },
  { path: '#/country/MEX', heading: /Mexico/ },
  { path: '#/network', heading: /\w/ },
  { path: '#/cases', heading: /\w/ },
  { path: '#/case/podravka', heading: /\w/ },
  { path: '#/coverage', heading: /\w/ },
  { path: '#/method', heading: /\w/ },
]

for (const r of ROUTES) {
  test(`route ${r.path} renders, links the thesis and passes axe`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(String(e)))
    await page.goto(r.path, { waitUntil: 'networkidle' })
    await expect(page.getByRole('heading', { level: 1 }).first()).toHaveText(r.heading)
    await expect(page.getByRole('link', { name: 'Read the thesis findings →' }).first()).toHaveAttribute('href', 'https://indiaclarke03-ops.github.io/UPFThesis/')
    const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
    expect(axe.violations.map((v) => v.id)).toEqual([])
    expect(errors).toEqual([])
  })
}

test('courtroom: 20 of 140 headline, table view and weaker-link toggle', async ({ page }) => {
  await page.goto('#/courtroom', { waitUntil: 'networkidle' })
  await expect(page.locator('.ct-stats')).toContainText('20')
  await expect(page.locator('.ct-stats')).toContainText('of 140')
  await page.getByRole('button', { name: 'Table' }).click()
  await expect(page.locator('.ct-table tbody tr')).toHaveCount(20)
  await page.getByLabel(/Show links that are/).check()
  await expect(page.locator('.ct-table tbody tr')).toHaveCount(29)
})

test('courtroom: reduced motion and 375px render without overflow', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 375, height: 812 }, reducedMotion: 'reduce' })
  const page = await ctx.newPage()
  await page.goto('#/courtroom', { waitUntil: 'networkidle' })
  await expect(page.locator('.ct-cards > li')).toHaveCount(5)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true)
})
