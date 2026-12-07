// Headless check of /lens with a fake camera fed from a y4m clip.
import { chromium } from 'playwright-core';
const y4m = process.argv[2] || '/tmp/lens-fake.y4m';
const gpu = false;
const qs = process.argv[3] || '';
const b = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  args: ['--no-sandbox', '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', `--use-file-for-fake-video-capture=${y4m}`,
    ...(gpu ? ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--enable-webgl'] : [])],
});
for (const [name, w, h] of [['lens-demo-desktop', 1280, 900], ['lens-demo-mobile', 390, 844]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, permissions: ['camera'] });
  const p = await ctx.newPage();
  const errs = []; const hosts = new Set();
  p.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
  p.on('console', (m) => (m.type() === 'error' || m.text().startsWith('lens frame')) && errs.push(m.type() + ': ' + m.text().slice(0, 200)));
  p.on('request', (r) => { try { hosts.add(new URL(r.url()).host); } catch {} });
  const posts = []; p.on('request', (r) => r.method() !== 'GET' && posts.push(r.method() + ' ' + r.url()));
  await p.goto('http://127.0.0.1:4180/lens' + qs, { waitUntil: 'networkidle' });
  if (name.endsWith('desktop')) await p.screenshot({ path: `screenshots/lens-idle-desktop.png` });
  const t0 = Date.now();
  await p.getByRole('button', { name: 'Start camera' }).click();
  await p.waitForSelector('[data-testid="fps"]', { timeout: 120000 });
  const tLoad = Date.now() - t0;
  await p.waitForTimeout(6000);
  const fps = await p.locator('[data-testid="fps"]').innerText();
  const delegate = await p.evaluate(() => document.querySelector('[data-testid="fps"]').parentElement.innerText);
  const ov = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  await p.screenshot({ path: `screenshots/${name}.png`, fullPage: true });
  console.log(name, { loadMs: tLoad, fps, badge: delegate.replace(/\s+/g, ' '), overflowX: ov, hosts: [...hosts], nonGet: posts, errs: errs.slice(0, 6) });
  await ctx.close();
}
await b.close();
