import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
for (const [name, w, h] of [['home-ehailing-panel', 1280, 900], ['home-ehailing-panel-mobile', 390, 844]]) {
  const p = await (await b.newContext({ viewport: { width: w, height: h } })).newPage();
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  await p.goto('http://127.0.0.1:4180/', { waitUntil: 'networkidle' });
  const el = p.locator('article').nth(1);
  await el.scrollIntoViewIfNeeded();
  await p.waitForTimeout(600);
  await el.screenshot({ path: `screenshots/${name}.png` });
  console.log(name, errs.join('|'));
}
await b.close();
