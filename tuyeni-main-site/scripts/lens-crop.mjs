// Close crops of the Lens panel, cut from a 2x full-page capture.
import { chromium } from 'playwright-core';
import { execFileSync } from 'node:child_process';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
for (const [n, w, h] of [['lens-section-desktop', 1440, 900], ['lens-section-mobile', 390, 844]]) {
  const p = await (await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2 })).newPage();
  await p.goto('http://127.0.0.1:4180/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(1500);
  const r = await p.evaluate(() => { const el = document.querySelector('#lens'); const r = el.getBoundingClientRect(); return { x: r.left, y: r.top + window.scrollY, w: r.width, h: r.height }; });
  await p.screenshot({ path: `/tmp/${n}-full.png`, fullPage: true });
  execFileSync('python3', ['-c', `from PIL import Image;im=Image.open('/tmp/${n}-full.png');im.crop((${Math.round(r.x * 2)},${Math.round(r.y * 2)},${Math.round((r.x + r.w) * 2)},${Math.round((r.y + r.h) * 2)})).save('screenshots/${n}.png')`]);
}
await b.close();
