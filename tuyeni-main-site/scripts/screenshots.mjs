import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const base = 'http://127.0.0.1:4180';
const shots = [
  ['home-desktop', '/', 1280, 800, false],
  ['home-desktop-full', '/', 1280, 800, true],
  ['home-mobile', '/', 390, 844, false],
  ['home-mobile-full', '/', 390, 844, true],
  ['rides-desktop', '/rides', 1280, 800, false],
  ['rides-desktop-full', '/rides', 1280, 800, true],
  ['rides-mobile-full', '/rides', 390, 844, true],
  ['operations-desktop', '/operations', 1280, 800, false],
  ['operations-desktop-full', '/operations', 1280, 800, true],
  ['operations-mobile', '/operations', 390, 844, false],
  ['operations-mobile-full', '/operations', 390, 844, true],
  ['about-desktop', '/about', 1280, 800, false],
  ['contact-desktop', '/contact', 1280, 800, false],
  ['services-desktop', '/services', 1280, 800, false],
  ['faq-desktop', '/faq', 1280, 800, false],
  ['drive-with-us-desktop', '/drive-with-us', 1280, 800, false],
  ['privacy-desktop', '/privacy-policy', 1280, 800, false],
  ['about-mobile-full', '/about', 390, 844, true],
  ['contact-mobile', '/contact', 390, 844, false],
  ['rides-mobile', '/rides', 390, 844, false],
  ['terms-desktop', '/terms-of-service', 1280, 800, false],
];
const only = process.argv[2];
for (const [name, path, w, h, full, theme] of shots) {
  if (only && !name.includes(only)) continue;
  const ctx = await b.newContext({ viewport: { width: w, height: h } });
  const p = await ctx.newPage();
  if (theme) await p.addInitScript((t) => localStorage.setItem('theme', t), theme);
  const errs = [];
  p.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
  p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  p.on('requestfailed', (r) => errs.push('FAILED ' + r.url()));
  await p.goto(base + path, { waitUntil: 'networkidle' });
  await p.evaluate(async () => {
    const step = 500;
    const h = document.documentElement.scrollHeight;
    for (let y = 0; y < h; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 90));
    }
    window.scrollTo(0, 0);
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-in'));
  });
  await p.waitForTimeout(250);
  const ov = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  await p.screenshot({ path: `screenshots/${name}.png`, fullPage: full });
  console.log(name, 'overflowX=' + ov, errs.join('|'));
  await ctx.close();
}
await b.close();
