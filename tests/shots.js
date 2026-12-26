// Captures the 5 deliverable screenshots at 1280x720 from real gameplay.
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const ROOT = path.resolve(__dirname, '..');
const URL = 'file://' + path.join(ROOT, 'index.html');
const OUT = path.join(ROOT, 'screenshots');
fs.mkdirSync(OUT, { recursive: true });

const SEED = { stars: { 1: 3, 2: 3, 3: 2, 4: 3, 5: 3, 6: 2, 7: 3, 8: 2, 9: 1, 10: 3, 11: 2, 12: 1, 13: 2, 14: 1, 15: 2, 16: 3, 17: 2, 18: 1, 19: 2, 20: 1, 21: 2, 22: 1, 23: 2, 24: 2, 25: 1 }, best: {}, endlessBest: 4, muted: false };

async function tapSlot(page, q) {
  const pt = await page.evaluate(q => window.BallastBay.slotClient(q.r, q.c, q.w, q.h), q);
  await page.mouse.click(pt.x, pt.y);
}
async function dragCrate(page, id, q, hold) {
  const box = await page.locator('#dock .chip[data-id="' + id + '"]').boundingBox();
  const sx = box.x + box.width / 2, sy = box.y + box.height / 2;
  await page.mouse.move(sx, sy);
  await page.mouse.down();
  await page.waitForTimeout(140);
  let pt = await page.evaluate(q => window.BallastBay.slotClient(q.r, q.c, q.w, q.h), q);
  await page.mouse.move((sx + pt.x) / 2, (sy + pt.y) / 2, { steps: 6 });
  await page.waitForTimeout(380);
  pt = await page.evaluate(q => window.BallastBay.slotClient(q.r, q.c, q.w, q.h), q);
  await page.mouse.move(pt.x, pt.y, { steps: 8 });
  await page.waitForTimeout(160);
  if (!hold) { await page.mouse.up(); await page.waitForTimeout(80); }
}

(async () => {
  const browser = await chromium.launch({ args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(URL);
  await page.evaluate(s => localStorage.setItem('ballastbay_save_v1', JSON.stringify(s)), SEED);
  await page.reload();
  await page.waitForTimeout(450);

  // 1. Title
  await page.screenshot({ path: path.join(OUT, '01-title.png') });
  console.log('shot 1 done');

  // 2. Level select
  await page.click('#btn-select');
  await page.waitForTimeout(300);
  await page.mouse.move(640, 690);
  await page.waitForTimeout(150);
  await page.screenshot({ path: path.join(OUT, '02-level-select.png') });
  console.log('shot 2 done');

  // 3. Level 11 Windward: drag a crate with the ghost visible over the hold
  await page.evaluate(() => window.BallastBay.startLevel(11));
  await page.waitForTimeout(6800);
  const sol11 = await page.evaluate(() => window.BallastBay.solveCurrent());
  const list11 = sol11.placement.slice().sort((a, b) => a.index - b.index);
  await dragCrate(page, list11[0].index, list11[0]);
  await dragCrate(page, list11[1].index, list11[1]);
  const q3 = list11[2];
  const box = await page.locator('#dock .chip[data-id="' + q3.index + '"]').boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.waitForTimeout(140);
  let pt = await page.evaluate(q => window.BallastBay.slotClient(q.r, q.c, q.w, q.h), q3);
  await page.mouse.move(pt.x - 46, pt.y + 36, { steps: 8 });
  await page.waitForTimeout(260);
  pt = await page.evaluate(q => window.BallastBay.slotClient(q.r, q.c, q.w, q.h), q3);
  await page.mouse.move(pt.x, pt.y, { steps: 8 });
  await page.waitForTimeout(320);
  await page.screenshot({ path: path.join(OUT, '03-windward-drag.png') });
  await page.mouse.up();
  await page.waitForTimeout(120);
  console.log('shot 3 done');

  // 4. Level 23 Waterline: all crates placed, hold ring filling (all four hazards)
  await page.evaluate(() => window.BallastBay.startLevel(23));
  await page.waitForTimeout(150);
  const sol23 = await page.evaluate(() => window.BallastBay.solveCurrent());
  for (const q of sol23.placement.slice().sort((a, b) => a.index - b.index)) {
    await page.click('#dock .chip[data-id="' + q.index + '"]');
    await tapSlot(page, q);
    await page.waitForTimeout(45);
  }
  await page.waitForTimeout(820);
  const mid = await page.evaluate(() => { const s = window.BallastBay.state(); return { placed: s.placed, hold: s.hold, status: s.status, tilt: s.tilt, limitNow: s.limitNow }; });
  console.log('level 23 at screenshot:', JSON.stringify(mid));
  await page.screenshot({ path: path.join(OUT, '04-waterline-hold.png') });

  // 5. Level 23 cleared overlay with 3 stars
  await page.waitForFunction(() => { const s = window.BallastBay.state(); return s.status === 'won' && s.overlayShown; }, null, { timeout: 9000 });
  await page.waitForTimeout(1100);
  const end = await page.evaluate(() => { const s = window.BallastBay.state(); return { result: s.result, overlay: s.overlayShown }; });
  console.log('level 23 result:', JSON.stringify(end));
  await page.screenshot({ path: path.join(OUT, '05-waterline-cleared.png') });

  console.log('console errors:', JSON.stringify(errors));
  if (errors.length) process.exit(1);
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
