// Renders tools/cover.html to cover.png (630x500) with Playwright.
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const ROOT = path.resolve(__dirname, '..');
  const browser = await chromium.launch({ args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 630, height: 500 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(ROOT, 'tools', 'cover.html'));
  await page.waitForTimeout(250);
  await page.screenshot({ path: path.join(ROOT, 'cover.png'), clip: { x: 0, y: 0, width: 630, height: 500 } });
  await browser.close();
  console.log('cover.png written');
})().catch(e => { console.error(e); process.exit(1); });
