// Draws the session report as one picture, on the visitor's device, so it can be saved or sent on WhatsApp.
import { fmtDur } from './activity.js';

export const LINE_COLOURS = { moving: '#1A5FE8', still: '#9CC0F7', idle: '#0A1F4A', raised: '#3DD4F5', call: '#3DD4F5', away: '#DCE5F1' };
const time = (d) => d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
const load = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });

export async function makeReport({ snap, watch, zoneName, logo }) {
  await document.fonts?.ready;
  const shots = watch.alerts.filter((a) => a.shot).slice(0, 4);
  const W = 1080; const rows = Math.ceil(shots.length / 2); const rest = watch.alerts.slice(0, 8);
  const H = 940 + (shots.length ? 70 + rows * 460 : 0) + (rest.length ? 90 + rest.length * 50 : 0) + (watch.zone ? 190 : 0);
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  const F = (w, s) => { x.font = `${w} ${s}px "Archivo Variable", sans-serif`; };
  const text = (t, X, Y, w = 400, s = 28, col = '#0A1F4A', al = 'left') => { F(w, s); x.fillStyle = col; x.textAlign = al; x.fillText(t, X, Y); };
  const fit = (t, max) => { let s = t; while (s.length > 3 && x.measureText(s).width > max) s = `${s.slice(0, -2)}…`; return s; };
  x.fillStyle = '#fff'; x.fillRect(0, 0, W, H);
  const g = x.createLinearGradient(0, 0, W, 300); g.addColorStop(0, '#1874DB'); g.addColorStop(0.5, '#1A5FE8'); g.addColorStop(1, '#0F45B8');
  x.fillStyle = g; x.fillRect(0, 0, W, 270);
  text('Tuyeni Lens', 60, 112, 700, 64, '#fff'); text('Session report', 60, 172, 400, 36, '#fff');
  const now = new Date(); const from = watch.started || now;
  text(`${now.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}, ${time(from)} to ${time(now)}`, 60, 224, 400, 28, '#fff');
  const m = await load(logo); if (m) { const h = 92; x.filter = 'brightness(0) invert(1)'; x.drawImage(m, W - 60 - (m.width / m.height) * h, 62, (m.width / m.height) * h, h); x.filter = 'none'; }

  let y = 350; const st = snap.stats;
  const cells = [['In view', fmtDur(st.present)], ['Moving', st.present ? `${Math.round((st.moving / st.present) * 100)}%` : '0%'], ['Idle', fmtDur(st.idle)], ['Phone in use', fmtDur(watch.phoneTotal)], ['Alerts', String(watch.alerts.length)], ['Session', fmtDur(watch.now - watch.first)]];
  cells.forEach(([k, v], i) => { const X = 60 + (i % 3) * 330; const Y = y + Math.floor(i / 3) * 130; text(k, X, Y, 400, 26, '#5C6D8B'); text(v, X, Y + 52, 700, 46); });
  y += 290;
  text('What happened, start to finish', 60, y, 700, 34); y += 28;
  const span = Math.max(1, watch.now - watch.first); x.fillStyle = LINE_COLOURS.away; x.fillRect(60, y, 960, 64);
  x.save(); x.beginPath(); x.rect(60, y, 960, 64); x.clip();
  for (const s of watch.line) { x.fillStyle = LINE_COLOURS[s.state] || LINE_COLOURS.away; x.fillRect(60 + ((s.from - watch.first) / span) * 960, y, Math.max(1, ((s.to - s.from) / span) * 960), 64); }
  x.restore();
  for (const a of watch.alerts) { x.fillStyle = '#C93A16'; x.fillRect(58 + ((a.t - watch.first) / span) * 960, y - 8, 5, 80); }
  y += 112; let X = 60;
  for (const [k, l] of [['moving', 'Moving'], ['still', 'Standing still'], ['idle', 'Idle'], ['call', 'Hand up or at ear'], ['away', 'Nobody'], ['alert', 'Alert']]) { x.fillStyle = k === 'alert' ? '#C93A16' : LINE_COLOURS[k]; x.fillRect(X, y - 18, 20, 20); text(l, X + 28, y, 400, 22, '#465878'); X += x.measureText(l).width + 56; }
  y += 80;
  if (watch.zone) {
    text(zoneName, 60, y, 700, 34); y += 50;
    [['Occupied', `${Math.round(watch.zone.share * 100)}% of the time`], ['Visits', String(watch.zone.visits)]].forEach(([k, v], i) => { text(k, 60 + i * 480, y, 400, 26, '#5C6D8B'); text(v, 60 + i * 480, y + 50, 700, 40); });
    y += 140;
  }
  if (shots.length) {
    text('Moments', 60, y, 700, 34); y += 30;
    const imgs = await Promise.all(shots.map((a) => load(a.shot)));
    shots.forEach((a, i) => {
      const bx = 60 + (i % 2) * 490; const by = y + Math.floor(i / 2) * 460; const im = imgs[i];
      x.fillStyle = '#0A1F4A'; x.fillRect(bx, by, 470, 352);
      if (im) { const k = Math.max(470 / im.width, 352 / im.height); const w = 470 / k; const h = 352 / k; x.drawImage(im, (im.width - w) / 2, (im.height - h) / 2, w, h, bx, by, 470, 352); }
      F(600, 26); text(fit(a.title, 460), bx, by + 388, 600, 26); text(`${time(a.at)}, ${a.detail}`, bx, by + 420, 400, 22, '#5C6D8B');
    });
    y += rows * 460 + 40;
  }
  if (rest.length) {
    text('Alerts', 60, y, 700, 34); y += 50;
    for (const a of rest) { text(time(a.at), 60, y, 400, 26, '#5C6D8B'); F(600, 26); text(a.title, 170, y, 600, 26); const w = x.measureText(a.title).width; F(400, 24); text(fit(a.detail, 1000 - 190 - w), 190 + w, y, 400, 24, '#5C6D8B'); y += 50; }
  }
  text('Made on this device by the live demo at tuyeni.app/lens', 60, H - 40, 400, 22, '#5C6D8B');
  return new Promise((ok) => c.toBlob(ok, 'image/png'));
}
