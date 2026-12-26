// Lens drawing: cyan→royal masks with a fine outline, hairline skeleton, glowing joints, small mono labels.
import { NAMES } from './activity.js';

const CY = [61, 212, 245];
const RO = [26, 95, 232];

const T = 0.6;
let maskCanvas = null;
let maskImg = null;

// solid: privacy mode. The person is painted over completely, so no face or clothing is shown.
export function drawMask(ctx, conf, mw, mh, W, H, mirror, solid = false) {
  if (!maskCanvas || maskCanvas.width !== mw || maskCanvas.height !== mh) {
    maskCanvas = document.createElement('canvas');
    maskCanvas.width = mw; maskCanvas.height = mh;
    maskImg = maskCanvas.getContext('2d').createImageData(mw, mh);
  }
  const d = maskImg.data;
  for (let y = 0; y < mh; y++) {
    for (let x = 0; x < mw; x++) {
      const i = y * mw + x;
      const c = conf[i];
      const t = (x / mw) * 0.6 + (y / mh) * 0.4;
      const p = i * 4;
      d[p] = CY[0] + (RO[0] - CY[0]) * t;
      d[p + 1] = CY[1] + (RO[1] - CY[1]) * t;
      d[p + 2] = CY[2] + (RO[2] - CY[2]) * t;
      const inside = c > T;
      const edge = inside && (x === 0 || y === 0 || x === mw - 1 || y === mh - 1
        || conf[i - 1] <= T || conf[i + 1] <= T || conf[i - mw] <= T || conf[i + mw] <= T);
      d[p + 3] = edge ? 235 : inside ? (solid ? 255 : 92 * Math.min(1, (c - T) * 5)) : 0;
      if (solid && inside && !edge) { d[p] = 12 + 14 * t; d[p + 1] = 18 + 30 * t; d[p + 2] = 30 + 60 * t; }
      if (edge) { d[p] = 190; d[p + 1] = 240; d[p + 2] = 255; }
    }
  }
  maskCanvas.getContext('2d').putImageData(maskImg, 0, 0);
  ctx.save();
  if (mirror) { ctx.translate(W, 0); ctx.scale(-1, 1); }
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(maskCanvas, 0, 0, W, H);
  ctx.restore();
}

export function drawPose(ctx, poses, connections, W, H, mirror, glow) {
  const X = (x) => (mirror ? (1 - x) * W : x * W);
  const s = Math.max(1, W / 960);
  for (const lm of poses) {
    ctx.save();
    ctx.lineWidth = 1.1 * s;
    ctx.strokeStyle = 'rgba(200, 240, 255, 0.85)';
    for (const { start, end } of connections) {
      const a = lm[start]; const b = lm[end];
      if (!a || !b || start < 11 || end < 11) continue;
      if ((a.visibility ?? 1) < 0.5 || (b.visibility ?? 1) < 0.5) continue;
      ctx.beginPath(); ctx.moveTo(X(a.x), a.y * H); ctx.lineTo(X(b.x), b.y * H); ctx.stroke();
    }
    for (let i = 0; i < lm.length; i++) {
      const p = lm[i];
      if ((i < 11 && i !== 0) || (p.visibility ?? 1) < 0.5) continue;
      ctx.beginPath();
      if (glow) { ctx.shadowColor = 'rgba(61, 212, 245, 0.95)'; ctx.shadowBlur = 10 * s; }
      ctx.fillStyle = '#E9FBFF';
      ctx.arc(X(p.x), p.y * H, 2.6 * s, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;
      ctx.beginPath(); ctx.strokeStyle = 'rgba(61, 212, 245, 0.7)'; ctx.lineWidth = 1 * s;
      ctx.arc(X(p.x), p.y * H, 5.5 * s, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();
  }
}

export function drawBoxes(ctx, dets, W, H, vw, mirror) {
  const k = W / vw;
  const s = Math.max(1, W / 960);
  ctx.save();
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#3DD4F5'); g.addColorStop(1, '#1A5FE8');
  for (const d of dets) {
    const b = d.boundingBox; const c = d.categories?.[0];
    if (!b || !c) continue;
    let x = b.originX * k; const y = b.originY * k; const w = b.width * k; const h = b.height * k;
    if (mirror) x = W - x - w;
    ctx.strokeStyle = g; ctx.lineWidth = 1 * s;
    ctx.strokeRect(x + 0.5, y + 0.5, w, h);
    const L = Math.min(18 * s, w / 4, h / 4);
    ctx.lineWidth = 2.2 * s; ctx.strokeStyle = '#3DD4F5';
    ctx.beginPath();
    ctx.moveTo(x, y + L); ctx.lineTo(x, y); ctx.lineTo(x + L, y);
    ctx.moveTo(x + w - L, y + h); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w, y + h - L);
    ctx.stroke();
    const text = `${(NAMES[c.categoryName] || c.categoryName || 'object').toUpperCase()}  ${c.score.toFixed(2)}`;
    ctx.font = `${10 * s}px "Archivo Variable", sans-serif`;
    const tw = ctx.measureText(text).width + 12 * s;
    const ty = y > 22 * s ? y - 20 * s : y + 4 * s;
    ctx.fillStyle = 'rgba(10, 14, 22, 0.78)';
    ctx.fillRect(x, ty, tw, 16 * s);
    ctx.fillStyle = '#CFF6FF';
    ctx.fillText(text, x + 6 * s, ty + 11.5 * s);
  }
  ctx.restore();
}

// A small label above the tracked person: what they are doing and for how long.
export function drawTag(ctx, head, title, sub, W, H, mirror, view = { x: 0, y: 0, w: W, h: H }) {
  if (!head) return;
  const s = Math.max(1, W / 960);
  const x = (mirror ? 1 - head.x : head.x) * W;
  const y = Math.max(view.y + 42 * s, head.y * H); // stay inside the part of the frame that is on screen
  ctx.save();
  ctx.font = `600 ${13 * s}px "Archivo Variable", system-ui, sans-serif`;
  const tw = ctx.measureText(title).width;
  ctx.font = `${10.5 * s}px "Archivo Variable", sans-serif`;
  const sw = sub ? ctx.measureText(sub).width + 10 * s : 0;
  const w = tw + sw + 22 * s; const h = 24 * s;
  const bx = Math.min(view.x + view.w - w - 6 * s, Math.max(view.x + 6 * s, x - w / 2)); const by = y - h - 8 * s;
  ctx.fillStyle = 'rgba(10, 14, 22, 0.86)';
  ctx.fillRect(bx, by, w, h);
  ctx.fillStyle = '#3DD4F5';
  ctx.fillRect(bx, by, 2 * s, h);
  ctx.strokeStyle = 'rgba(61, 212, 245, 0.6)'; ctx.lineWidth = 1 * s;
  ctx.beginPath(); ctx.moveTo(x, by + h); ctx.lineTo(x, y); ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `600 ${13 * s}px "Archivo Variable", system-ui, sans-serif`;
  ctx.fillText(title, bx + 10 * s, by + 16.5 * s);
  if (sub) {
    ctx.fillStyle = '#9FB2C8';
    ctx.font = `${10.5 * s}px "Archivo Variable", sans-serif`;
    ctx.fillText(sub, bx + 20 * s + tw, by + 16 * s);
  }
  ctx.restore();
}

// The zone the visitor drew, with how long it has been occupied or empty. Red once an alert is due.
export function drawZone(ctx, zone, title, sub, hot, W, H) {
  if (!zone) return;
  const s = Math.max(1, W / 960);
  const x = zone.x * W; const y = zone.y * H; const w = zone.w * W; const h = zone.h * H;
  const col = hot ? '#FF6A3D' : '#3DD4F5';
  ctx.save();
  ctx.fillStyle = hot ? 'rgba(201, 58, 22, 0.20)' : 'rgba(61, 212, 245, 0.10)';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = col; ctx.lineWidth = 2 * s; ctx.setLineDash([10 * s, 6 * s]);
  ctx.strokeRect(x, y, w, h);
  ctx.setLineDash([]);
  if (title) {
    ctx.font = `600 ${13 * s}px "Archivo Variable", sans-serif`;
    const text = sub ? `${title}, ${sub}` : title;
    const tw = ctx.measureText(text).width + 16 * s;
    ctx.fillStyle = hot ? '#C93A16' : 'rgba(10, 31, 74, 0.88)';
    ctx.fillRect(x, y + h - 24 * s, tw, 24 * s);
    ctx.fillStyle = '#fff';
    ctx.fillText(text, x + 8 * s, y + h - 7.5 * s);
  }
  ctx.restore();
}
