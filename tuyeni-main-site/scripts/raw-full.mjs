// Full-page capture with NO scrolling and no forced reveals: what a naive full-page capture sees.
import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
for (const [n, w, h] of [['raw-home-desktop-full', 1280, 800], ['raw-home-mobile-full', 390, 844]]) {
  const p = await (await b.newContext({ viewport: { width: w, height: h } })).newPage();
  await p.goto('http://127.0.0.1:4180/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(1500);
  await p.screenshot({ path: `screenshots/${n}.png`, fullPage: true });
}
await b.close();
