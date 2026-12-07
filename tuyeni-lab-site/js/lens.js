// Tuyeni Lens, Lab edition: objects, people count, pose and cut-out, all in the browser.
// Runtime and models are self-hosted on tuyeni.app; camera frames never leave the device.
const LIB = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.3.0/+esm';
let FilesetResolver, ImageSegmenter, PoseLandmarker, ObjectDetector; // loaded when the camera starts

const $ = (id) => document.getElementById(id);
const BASE = 'https://www.tuyeni.app/lens-models';
const MODELS = { seg: 'selfie_segmenter.tflite', pose: 'pose_landmarker_lite.task', obj: 'efficientdet_lite0.tflite' };
const NEED = { objects: ['obj'], people: ['obj'], pose: ['pose'], cutout: ['seg'] };
const TIPS = {
  objects: 'Point the camera at a desk, a street or a shelf. It names what it sees.',
  people: 'Counts the people in view, like a queue at a counter or a gate.',
  pose: 'Tracks 33 points on the body. Used for safety, sport and physio.',
  cutout: 'Separates people from the background, live. Used for video calls and privacy.',
};

let mode = 'objects', engine = {}, fileset = null, stream = null, raf = 0, facing = 'user', running = false;
const video = $('lv'), canvas = $('lc'), ctx = canvas.getContext('2d');

function setStatus(t) { $('lStatus').textContent = t; }
function softwareGL() {
  try { const gl = document.createElement('canvas').getContext('webgl2'); if (!gl) return true; const ext = gl.getExtension('WEBGL_debug_renderer_info'); return /swiftshader|llvmpipe|software/i.test(String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : '')); } catch (e) { return true; }
}
const ORDER = softwareGL() ? ['CPU'] : ['GPU', 'CPU'];
async function make(Task, key, extra) {
  const buf = new Uint8Array(await (await fetch(`${BASE}/${MODELS[key]}`)).arrayBuffer());
  for (const delegate of ORDER) {
    try { return await Task.createFromOptions(fileset, { baseOptions: { modelAssetBuffer: buf, delegate }, runningMode: 'VIDEO', ...extra }); } catch (e) { if (delegate === 'CPU') throw e; }
  }
}
async function ensure(m) {
  if (!fileset) { setStatus('Loading the vision runtime…'); ({ FilesetResolver, ImageSegmenter, PoseLandmarker, ObjectDetector } = await import(LIB)); fileset = await FilesetResolver.forVisionTasks(`${BASE}/wasm`); }
  for (const k of NEED[m]) {
    if (engine[k]) continue;
    setStatus('Loading the model…');
    if (k === 'obj') engine.obj = await make(ObjectDetector, 'obj', { scoreThreshold: 0.45, maxResults: 10 });
    if (k === 'pose') engine.pose = await make(PoseLandmarker, 'pose', { numPoses: 2 });
    if (k === 'seg') engine.seg = await make(ImageSegmenter, 'seg', { outputConfidenceMasks: true, outputCategoryMask: false });
  }
}

async function openCam() {
  if (stream) stream.getTracks().forEach((t) => t.stop());
  stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: facing, width: { ideal: 1280 }, height: { ideal: 720 } } });
  video.srcObject = stream; await video.play();
}

async function start() {
  if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) { setStatus('The camera needs a secure connection and a recent browser.'); return; }
  $('lStart').disabled = true;
  try {
    setStatus('Asking for the camera…'); await openCam();
    await ensure(mode);
    $('lStage').classList.add('on'); $('lStart').hidden = true; $('lFlip').hidden = false; $('lStop').hidden = false;
    setStatus('Live · nothing leaves this device'); running = true; loop();
  } catch (e) {
    const denied = e && (e.name === 'NotAllowedError' || e.name === 'SecurityError');
    setStatus(denied ? 'Camera access was blocked. Allow it in your browser settings and try again.' : 'Could not start. Reload the page and try again.');
    $('lStart').disabled = false;
  }
}
function stop() {
  running = false; cancelAnimationFrame(raf); if (stream) stream.getTracks().forEach((t) => t.stop()); stream = null;
  $('lStage').classList.remove('on'); $('lStart').hidden = false; $('lStart').disabled = false; $('lFlip').hidden = true; $('lStop').hidden = true; $('lCount').hidden = true;
  setStatus('Stopped.');
}

/* ---------- drawing ---------- */
const mask = document.createElement('canvas'), mctx = mask.getContext('2d'), off = document.createElement('canvas'), octx = off.getContext('2d');
function boxes(dets, W, H, mirror, onlyPeople) {
  const s = Math.max(1, W / 900); let n = 0;
  for (const d of dets) {
    const b = d.boundingBox, c = d.categories?.[0]; if (!b || !c) continue;
    if (onlyPeople && c.categoryName !== 'person') continue; n++;
    let x = b.originX; if (mirror) x = W - x - b.width;
    ctx.strokeStyle = onlyPeople ? '#F5A623' : '#3DD4F5'; ctx.lineWidth = 2.4 * s;
    const L = Math.min(22 * s, b.width / 3, b.height / 3);
    ctx.beginPath();
    for (const [px, py, dx, dy] of [[x, b.originY, 1, 1], [x + b.width, b.originY, -1, 1], [x, b.originY + b.height, 1, -1], [x + b.width, b.originY + b.height, -1, -1]]) { ctx.moveTo(px, py + dy * L); ctx.lineTo(px, py); ctx.lineTo(px + dx * L, py); }
    ctx.stroke();
    ctx.strokeStyle = 'rgba(244,247,251,.35)'; ctx.lineWidth = 1 * s; ctx.strokeRect(x, b.originY, b.width, b.height);
    const label = onlyPeople ? `PERSON ${n}` : `${(c.categoryName || 'object').toUpperCase()} ${Math.round(c.score * 100)}%`;
    ctx.font = `600 ${13 * s}px Inter, system-ui, sans-serif`;
    const tw = ctx.measureText(label).width + 14 * s, ty = b.originY > 26 * s ? b.originY - 24 * s : b.originY + 4 * s;
    ctx.fillStyle = onlyPeople ? '#F5A623' : '#3DD4F5'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, ty, tw, 20 * s, 6 * s) : ctx.rect(x, ty, tw, 20 * s); ctx.fill();
    ctx.fillStyle = '#0A0E16'; ctx.fillText(label, x + 7 * s, ty + 14.5 * s);
  }
  return n;
}
function skeleton(poses, W, H, mirror) {
  const X = (x) => (mirror ? (1 - x) * W : x * W), s = Math.max(1, W / 900);
  for (const lm of poses) {
    ctx.lineWidth = 3 * s; ctx.strokeStyle = 'rgba(61,212,245,.9)'; ctx.lineCap = 'round';
    for (const { start, end } of PoseLandmarker.POSE_CONNECTIONS) {
      const a = lm[start], b = lm[end]; if (!a || !b || start < 11 || end < 11 || (a.visibility ?? 1) < 0.5 || (b.visibility ?? 1) < 0.5) continue;
      ctx.beginPath(); ctx.moveTo(X(a.x), a.y * H); ctx.lineTo(X(b.x), b.y * H); ctx.stroke();
    }
    for (let i = 11; i < lm.length; i++) { const p = lm[i]; if ((p.visibility ?? 1) < 0.5) continue; ctx.fillStyle = '#F4F7FB'; ctx.beginPath(); ctx.arc(X(p.x), p.y * H, 4.5 * s, 0, 7); ctx.fill(); }
    const nose = lm[0], lw = lm[15], rw = lm[16];
    if (nose && lw && rw && lw.y < nose.y && rw.y < nose.y) { ctx.fillStyle = '#F5A623'; ctx.font = `700 ${22 * s}px Inter, system-ui`; ctx.fillText('HANDS UP', X(nose.x) - 60 * s, Math.max(30 * s, nose.y * H - 60 * s)); }
  }
}
function cutout(conf, mw, mh, W, H, mirror) {
  if (mask.width !== mw || mask.height !== mh) { mask.width = mw; mask.height = mh; }
  const img = mctx.createImageData(mw, mh), d = img.data;
  for (let i = 0; i < conf.length; i++) { d[i * 4 + 3] = Math.max(0, Math.min(255, (conf[i] - 0.35) * 600)); }
  mctx.putImageData(img, 0, 0);
  if (off.width !== W || off.height !== H) { off.width = W; off.height = H; }
  octx.clearRect(0, 0, W, H); octx.save(); if (mirror) { octx.translate(W, 0); octx.scale(-1, 1); }
  octx.drawImage(mask, 0, 0, W, H); octx.globalCompositeOperation = 'source-in'; octx.drawImage(video, 0, 0, W, H); octx.restore(); octx.globalCompositeOperation = 'source-over';
  const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#0B1E44'); g.addColorStop(0.6, '#1A5FE8'); g.addColorStop(1, '#3DD4F5');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(255,255,255,.06)'; for (let x = 0; x < W; x += 48) ctx.fillRect(x, 0, 1, H); for (let y = 0; y < H; y += 48) ctx.fillRect(0, y, W, 1);
  ctx.drawImage(off, 0, 0);
}

function loop() {
  let lastTs = 0, frame = 0, dets = [], poses = [], conf = null, mw = 0, mh = 0, ema = 0, last = performance.now();
  const tick = async () => {
    if (!running) return; raf = requestAnimationFrame(tick);
    if (video.readyState < 2 || !video.videoWidth) return;
    const W = video.videoWidth, H = video.videoHeight, mirror = facing === 'user';
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    let ts = performance.now(); if (ts <= lastTs) ts = lastTs + 1; lastTs = ts;
    const m = mode;
    try {
      if ((m === 'objects' || m === 'people') && engine.obj && frame % 2 === 0) dets = engine.obj.detectForVideo(video, ts).detections || [];
      if (m === 'pose' && engine.pose) poses = engine.pose.detectForVideo(video, ts).landmarks || [];
      if (m === 'cutout' && engine.seg) engine.seg.segmentForVideo(video, ts, (r) => { const k = r.confidenceMasks?.[0]; if (k) { conf = k.getAsFloat32Array().slice(); mw = k.width; mh = k.height; } });
    } catch (e) { /* skip a bad frame */ }
    frame++;
    if (m === 'cutout' && conf) cutout(conf, mw, mh, W, H, mirror);
    else { ctx.save(); if (mirror) { ctx.translate(W, 0); ctx.scale(-1, 1); } ctx.drawImage(video, 0, 0, W, H); ctx.restore(); ctx.fillStyle = 'rgba(10,14,22,.15)'; ctx.fillRect(0, 0, W, H); }
    if (m === 'objects') boxes(dets, W, H, mirror, false);
    if (m === 'people') { const n = boxes(dets, W, H, mirror, true); $('lCount').hidden = false; $('lCountN').textContent = n; } else $('lCount').hidden = true;
    if (m === 'pose') skeleton(poses, W, H, mirror);
    const now = performance.now(); ema = ema ? ema * 0.9 + (now - last) * 0.1 : now - last; last = now;
    if (frame % 20 === 0) $('lFps').textContent = `${Math.round(1000 / ema)} fps`;
  };
  tick();
}

document.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', async () => {
  mode = b.dataset.mode; $('lTip').textContent = TIPS[mode];
  document.querySelectorAll('[data-mode]').forEach((x) => x.setAttribute('aria-pressed', x === b));
  if (running) { try { await ensure(mode); setStatus('Live · nothing leaves this device'); } catch (e) { setStatus('Could not load that model. Try again.'); } }
}));
$('lStart').addEventListener('click', start);
$('lStop').addEventListener('click', stop);
$('lFlip').addEventListener('click', async () => { facing = facing === 'user' ? 'environment' : 'user'; try { await openCam(); } catch (e) { facing = facing === 'user' ? 'environment' : 'user'; } });
$('lTip').textContent = TIPS[mode];
