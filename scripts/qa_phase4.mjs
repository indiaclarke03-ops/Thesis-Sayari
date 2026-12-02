// Phase 4 QA shots + axe: node scripts/qa_phase4.mjs <outdir>
import { chromium } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
const out = process.argv[2]
const base = 'http://localhost:4174/'
const browser = await chromium.launch()
async function page(opts) { const ctx = await browser.newContext(opts); const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e))); p.on('console', (m) => m.type() === 'error' && errs.push(m.text())); p.errs = errs; return p }
// 1 home, viewport
let p = await page({ viewport: { width: 1440, height: 900 } })
await p.goto(base + '#/', { waitUntil: 'networkidle' }); await p.waitForTimeout(800)
await p.screenshot({ path: `${out}/home_1440.png` })
// 2 courtroom with weaker links + hover tooltip
await p.goto(base + '#/courtroom', { waitUntil: 'networkidle' }); await p.waitForTimeout(1200)
await p.getByLabel(/Show links that are/).check(); await p.waitForTimeout(900)
const item = p.locator('g.ct-item').filter({ has: p.locator('text=Holding Tonicorp') }).first()
const box = await item.boundingBox(); await p.mouse.move(box.x + 40, box.y + 12); await p.waitForTimeout(300)
await p.screenshot({ path: `${out}/courtroom_weaker_hover.png`, fullPage: true })
// 3 table view
await p.getByRole('button', { name: 'Table' }).click(); await p.waitForTimeout(300)
await p.screenshot({ path: `${out}/courtroom_table.png`, clip: { x: 0, y: 560, width: 1440, height: 900 } })
// axe on both routes (light)
const res = {}
for (const r of ['#/', '#/courtroom']) {
  const q = await page({ viewport: { width: 1440, height: 900 } }); await q.goto(base + r, { waitUntil: 'networkidle' }); await q.waitForTimeout(800)
  const a = await new AxeBuilder({ page: q }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
  res[r] = a.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.length} nodes — ${v.nodes[0]?.target}`)
  if (q.errs.length) res[r + ' errors'] = q.errs
}
// dark + axe dark
const d = await page({ viewport: { width: 1440, height: 900 }, colorScheme: 'dark' })
await d.goto(base + '#/courtroom', { waitUntil: 'networkidle' }); await d.waitForTimeout(1500)
await d.screenshot({ path: `${out}/courtroom_dark.png`, fullPage: true })
const ad = await new AxeBuilder({ page: d }).withTags(['wcag2a', 'wcag2aa']).analyze()
res['dark courtroom'] = ad.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.length} — ${v.nodes[0]?.target}`)
// mobile 375 + 768, reduced motion
for (const [w, h] of [[375, 812], [768, 1024]]) {
  const m = await page({ viewport: { width: w, height: h }, reducedMotion: 'reduce' })
  await m.goto(base + '#/courtroom', { waitUntil: 'networkidle' }); await m.waitForTimeout(800)
  await m.screenshot({ path: `${out}/courtroom_${w}.png`, fullPage: true })
  res[`overflow ${w}`] = await m.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)
}
console.log(JSON.stringify(res, null, 1))
await browser.close()
