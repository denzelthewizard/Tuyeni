import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();
await p.goto('http://127.0.0.1:4180/', { waitUntil: 'networkidle' });
await p.waitForTimeout(1500);
await p.screenshot({ path: 'screenshots/home-1440.png' });
const keys = [];
for (const k of keys) {
  await p.evaluate((k) => { const el = document.querySelector(`[data-key="${k}"]`); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + el.offsetHeight / 2 - window.innerHeight / 2); }, k);
  await p.waitForTimeout(1200);
  await p.screenshot({ path: `screenshots/home-sticky-${k}.png` });
}
await b.close();
