// Screenshot helper: node scripts/shot.mjs <url> <out.png> [width] [height] [colorScheme] [reducedMotion]
import { chromium } from '@playwright/test'
const [url, out, w = '1440', h = '900', scheme = 'light', motion = 'no-preference', full = 'full'] = process.argv.slice(2)
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: +w, height: +h }, colorScheme: scheme, reducedMotion: motion })
const errors = []
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
page.on('pageerror', (e) => errors.push(String(e)))
await page.goto(url, { waitUntil: 'networkidle' })
await page.waitForTimeout(1600)
await page.screenshot({ path: out, fullPage: full === 'full' })
if (errors.length) console.log('PAGE ERRORS:', errors)
await browser.close()
