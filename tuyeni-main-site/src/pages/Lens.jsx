import { useCallback, useEffect, useRef, useState } from 'react';
import usePageTitle from '../components/usePageTitle.js';
import Icon from '../components/Icons.jsx';
import ClosingBand from '../components/ClosingBand.jsx';
import ForecourtScene from '../components/ForecourtScene.jsx';
import { LensPicture } from '../components/LensCompare.jsx';
import mark from '../assets/t-mark.png';
import { drawMask, drawPose, drawBoxes, drawTag, drawZone } from '../lens/draw.js';
import { createTracker, TASKS, fmtDur } from '../lens/activity.js';
import { createWatch, RULES, DEFAULT_RULES } from '../lens/watch.js';
import { makeReport, LINE_COLOURS } from '../lens/report.js';

const DEBUG = typeof location !== 'undefined' && /[?&]debug/.test(location.search);

const LAYERS = [
  ['seg', 'Segmentation'],
  ['pose', 'Pose'],
  ['obj', 'Objects'],
  ['privacy', 'Privacy mode'],
];

const EMPTY = { state: 'away', label: 'Nobody in view', held: 0, people: 0, stats: { present: 0, moving: 0, idle: 0, call: 0 }, events: [], done: {}, objects: [] };
const EMPTY_WATCH = { zone: null, alerts: [], fresh: [], line: [], first: 0, now: 0, started: null, phoneTotal: 0, zoneDone: false };
const LEGEND = [['moving', 'Moving'], ['still', 'Standing still'], ['idle', 'Idle'], ['call', 'Hand up or at ear'], ['away', 'Nobody']];
const clockTime = (d) => d.toLocaleTimeString('en-GB', { hour12: false });

const MESSAGES = {
  denied: ['Camera access was blocked.', 'Allow camera access for this site in your browser settings, then try again.'],
  nocamera: ['No camera found.', 'Connect a camera, or open this page on a phone or laptop with one.'],
  unsupported: ['This browser can’t run the demo.', 'Try a recent version of Chrome, Edge, Safari or Firefox.'],
  insecure: ['The camera needs a secure connection.', 'Open this page over https.'],
  error: ['Something went wrong.', 'Reload the page and try again.'],
};

function supportState() {
  if (typeof window === 'undefined') return 'idle';
  if (!window.isSecureContext) return 'insecure';
  if (!navigator.mediaDevices?.getUserMedia || typeof WebAssembly === 'undefined') return 'unsupported';
  return 'idle';
}

// Two short notes, made in the browser. No sound file is loaded.
let audio = null;
function chime() {
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    audio.resume?.();
    [[880, 0], [1175, 0.14]].forEach(([f, d]) => {
      const o = audio.createOscillator(); const g = audio.createGain(); const t = audio.currentTime + d;
      o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
      o.connect(g).connect(audio.destination); o.start(t); o.stop(t + 0.32);
    });
  } catch { /* sound is optional */ }
}

// The part of the frame that is on screen (the picture is cropped to fill its box), in frame pixels.
function visible(el, W, H) {
  const k = Math.max(el.clientWidth / W, el.clientHeight / H) || 1;
  const w = el.clientWidth / k; const h = el.clientHeight / k;
  return { x: (W - w) / 2, y: (H - h) / 2, w, h };
}

export default function Lens() {
  usePageTitle('Tuyeni Lens');
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const engineRef = useRef(null);
  const streamRef = useRef(null);
  const rafRef = useRef(0);
  const layersRef = useRef({ seg: true, pose: true, obj: true, privacy: false });
  const trackerRef = useRef(null);
  const [snap, setSnap] = useState(EMPTY);
  const facingRef = useRef('user');
  const [state, setState] = useState(supportState);
  const [progress, setProgress] = useState({ p: 0, phase: '' });
  const [layers, setLayers] = useState(layersRef.current);
  const [fps, setFps] = useState(0);
  const [delegate, setDelegate] = useState('');
  const [canSwitch, setCanSwitch] = useState(false);
  const [mirror, setMirror] = useState(true);

  const [watch, setWatch] = useState(EMPTY_WATCH);
  const [zone, setZoneState] = useState(null);
  const [zoneName, setZoneName] = useState('Counter');
  const [drawing, setDrawing] = useState(false);
  const [rules, setRules] = useState(DEFAULT_RULES);
  const [sound, setSound] = useState(false);
  const [saving, setSaving] = useState(false);
  const [open, setOpen] = useState(null);
  const watchRef = useRef(null);
  const live = useRef({ zone: null, zoneName: 'Counter', rules: DEFAULT_RULES, sound: false });
  live.current = { zone, zoneName: zoneName.trim() || 'Zone', rules, sound };
  const dragRef = useRef(null);

  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const stopStream = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  }, []);

  useEffect(() => () => {
    stopStream();
    const e = engineRef.current;
    if (e) { e.seg?.task.close(); e.pose?.task.close(); e.obj?.task.close(); }
  }, [stopStream]);

  const loop = useCallback(() => {
    const video = videoRef.current; const canvas = canvasRef.current; const eng = engineRef.current;
    if (!video || !canvas || !eng) return;
    const ctx = canvas.getContext('2d');
    let last = performance.now(); let ema = 0; let shown = last; let frame = 0; let lastTs = 0;
    let conf = null; let mw = 0; let mh = 0; let poses = []; let dets = []; let sn = EMPTY; let pushed = 0;
    if (!trackerRef.current) trackerRef.current = createTracker();
    const tracker = trackerRef.current;
    if (!watchRef.current) { watchRef.current = createWatch(tracker.note); if (live.current.zone) watchRef.current.setZone(live.current.zone); }
    let wt = EMPTY_WATCH;
    const every = eng.objModel === 'lite2' ? 3 : 2; let pen = null; let penHits = 0; const streak = {}; let raw = [];
    // An object must be seen clearly, several checks in a row, before it is shown. Stops one-frame guesses.
    const MIN = { laptop: 0.65, tv: 0.6, book: 0.55, keyboard: 0.55 }; const NEED = 4; let clsTs = 0; let clsOn = !!eng.cls;
    const isMirror = facingRef.current === 'user';
    const fresh = [];
    const tick = () => {
      rafRef.current = requestAnimationFrame(tick);
      if (video.readyState < 2 || !video.videoWidth) return;
      const W = video.videoWidth; const H = video.videoHeight;
      if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
      let ts = performance.now(); if (ts <= lastTs) ts = lastTs + 1; lastTs = ts;
      const L = layersRef.current;
      try {
        if (L.seg || L.privacy) {
          eng.seg.task.segmentForVideo(video, ts, (r) => {
            const m = r.confidenceMasks?.[0];
            if (m) { conf = m.getAsFloat32Array().slice(); mw = m.width; mh = m.height; }
          });
        }
        poses = eng.pose.task.detectForVideo(video, ts).landmarks || [];
        if (frame % every === 0) {
          raw = (eng.obj.task.detectForVideo(video, ts).detections || []).filter((d) => { const c = d.categories?.[0]; return c && c.score >= (MIN[c.categoryName] || 0.5); });
          const seen = new Set(raw.map((d) => d.categories[0].categoryName));
          for (const k of Object.keys(streak)) if (!seen.has(k)) streak[k] = 0;
          for (const k of seen) streak[k] = (streak[k] || 0) + 1;
          dets = raw.filter((d) => streak[d.categories[0].categoryName] >= NEED);
        }
        // Small things in the hand (a pen) are too small for the detector, so classify the area around each hand.
        if (clsOn && frame % 6 === 3) {
          let hit = null; const lm = poses[0];
          if (lm) {
            const sw = Math.max(0.05, Math.hypot(lm[11].x - lm[12].x, lm[11].y - lm[12].y));
            for (const [el, wr] of [[13, 15], [14, 16]]) {
              const w = lm[wr]; const e = lm[el];
              if (!w || (w.visibility ?? 1) < 0.5) continue;
              const hx = w.x + (e ? (w.x - e.x) * 0.35 : 0); const hy = w.y + (e ? (w.y - e.y) * 0.35 : 0);
              const rx = sw * 0.75; const ry = rx * (W / H);
              const roi = { left: Math.max(0, hx - rx), top: Math.max(0, hy - ry), right: Math.min(1, hx + rx), bottom: Math.min(1, hy + ry) };
              if (roi.right - roi.left < 0.05 || roi.bottom - roi.top < 0.05) continue;
              clsTs = Math.max(clsTs + 1, Math.round(ts));
              let cats = [];
              try { cats = eng.cls.task.classifyForVideo(video, clsTs, { regionOfInterest: roi }).classifications?.[0]?.categories || []; } catch { clsOn = false; break; }
              const c = cats.find((k) => /ballpoint|fountain pen|pencil|quill|felt-tip|marker/i.test(k.categoryName || '') && k.score > 0.3);
              if (c) hit = { categories: [{ categoryName: 'pen', score: c.score }], boundingBox: { originX: roi.left * W, originY: roi.top * H, width: (roi.right - roi.left) * W, height: (roi.bottom - roi.top) * H } };
            }
          }
          penHits = hit ? penHits + 1 : 0;
          pen = hit && penHits >= 4 ? hit : null;
        }
        if (pen) dets = [...dets.filter((d) => d.categories?.[0]?.categoryName !== 'pen'), pen];
        sn = tracker.update(poses, dets, ts, W / H);
        const points = [];
        for (const lm of poses) {
          const a = lm[11]; const b = lm[12];
          if (!a || !b || (a.visibility ?? 1) < 0.5 || (b.visibility ?? 1) < 0.5) continue;
          const px = (a.x + b.x) / 2; points.push({ x: isMirror ? 1 - px : px, y: (a.y + b.y) / 2 });
        }
        const phone = dets.some((d) => d.categories?.[0]?.categoryName === 'cell phone');
        const got = watchRef.current.update({ state: sn.state, held: sn.held, points, phone, rules: live.current.rules, zoneName: live.current.zoneName, now: ts });
        fresh.push(...got.fresh); wt = got;
      } catch { /* skip a bad frame */ }
      if (DEBUG && frame % 30 === 0) console.info('lens frame ms', Math.round(performance.now() - ts));
      frame++;
      ctx.save();
      if (isMirror) { ctx.translate(W, 0); ctx.scale(-1, 1); }
      ctx.drawImage(video, 0, 0, W, H);
      ctx.restore();
      ctx.fillStyle = 'rgba(10, 14, 22, 0.18)'; ctx.fillRect(0, 0, W, H);
      if ((L.seg || L.privacy) && conf) drawMask(ctx, conf, mw, mh, W, H, isMirror, L.privacy);
      const view = visible(canvas, W, H); const Z = live.current.zone;
      if (Z) drawZone(ctx, Z, live.current.zoneName, wt.zone ? `${wt.zone.occupied ? 'occupied' : 'empty'} ${fmtDur(wt.zone.held)}` : '', wt.zone?.hot, W, H);
      if (L.obj) drawBoxes(ctx, dets, W, H, W, isMirror);
      if (L.pose) drawPose(ctx, poses, eng.connections, W, H, isMirror, !reduced);
      if (sn.state !== 'away') drawTag(ctx, sn.head, sn.label, sn.held >= 1000 ? fmtDur(sn.held) : '', W, H, isMirror, view);
      if (fresh.length) {
        // Keep a small still of the moment, exactly as it is drawn, so privacy mode applies to it too.
        const k = Math.min(1, 640 / view.w); const c = document.createElement('canvas'); c.width = view.w * k; c.height = view.h * k;
        c.getContext('2d').drawImage(canvas, view.x, view.y, view.w, view.h, 0, 0, c.width, c.height);
        const shot = c.toDataURL('image/jpeg', 0.72);
        for (const a of fresh) a.shot = shot;
        fresh.length = 0; pushed = 0;
        if (live.current.sound) { chime(); navigator.vibrate?.(120); }
      }
      const now = performance.now(); const dt = now - last; last = now;
      ema = ema ? ema * 0.9 + dt * 0.1 : dt;
      if (now - shown > 500) { shown = now; setFps(Math.round(1000 / ema)); }
      if (now - pushed > 250) { pushed = now; setSnap({ ...sn, stats: { ...sn.stats }, done: { ...sn.done, zone: wt.zoneDone } }); setWatch({ ...wt }); }
    };
    tick();
  }, [reduced]);

  const openCamera = useCallback(async () => {
    stopStream();
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: { facingMode: facingRef.current, width: { ideal: 1280 }, height: { ideal: 720 } },
    });
    streamRef.current = stream;
    const s = stream.getVideoTracks()[0]?.getSettings?.() || {};
    if (s.facingMode) facingRef.current = s.facingMode === 'environment' ? 'environment' : 'user';
    setMirror(facingRef.current === 'user');
    const v = videoRef.current;
    v.srcObject = stream;
    await v.play();
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      setCanSwitch(devices.filter((d) => d.kind === 'videoinput').length > 1);
    } catch { /* ignore */ }
  }, [stopStream]);

  const start = useCallback(async () => {
    setState('starting');
    try {
      await openCamera();
    } catch (e) {
      const n = e?.name;
      setState(n === 'NotAllowedError' || n === 'SecurityError' ? 'denied' : n === 'NotFoundError' || n === 'OverconstrainedError' || n === 'NotReadableError' ? 'nocamera' : 'error');
      return;
    }
    try {
      if (!engineRef.current) {
        setState('loading');
        const { loadLens } = await import('../lens/engine.js');
        engineRef.current = await loadLens((p, phase) => setProgress({ p, phase }));
        setDelegate(`${engineRef.current.seg.delegate} · objects ${engineRef.current.objModel === 'lite2' ? 'large' : 'small'}${engineRef.current.cls ? ' · hand reader on' : ''}`);
      }
      setState('running');
      loop();
    } catch (e) {
      console.warn('Lens failed to load', e);
      stopStream();
      setState(typeof WebAssembly === 'undefined' ? 'unsupported' : 'error');
    }
  }, [openCamera, loop, stopStream]);

  const stop = () => { stopStream(); setState('idle'); setFps(0); };
  const reset = () => { trackerRef.current = null; watchRef.current = null; setSnap(EMPTY); setWatch(EMPTY_WATCH); setOpen(null); if (state === 'running') { cancelAnimationFrame(rafRef.current); loop(); } };

  const setZone = (z) => { setZoneState(z); live.current.zone = z; watchRef.current?.setZone(z); };
  // Screen position to a place in the frame, 0..1.
  const at = (e) => {
    const el = canvasRef.current; const r = el.getBoundingClientRect(); const v = visible(el, el.width, el.height);
    const cl = (n) => Math.min(1, Math.max(0, n));
    return { x: (v.x + cl((e.clientX - r.left) / r.width) * v.w) / el.width, y: (v.y + cl((e.clientY - r.top) / r.height) * v.h) / el.height };
  };
  const beginZone = () => {
    if (drawing) { setDrawing(false); return; }
    // Start with a zone in the middle, so it also works without dragging.
    if (!zone) { const el = canvasRef.current; const v = visible(el, el.width, el.height); setZone({ x: (v.x + v.w * 0.52) / el.width, y: (v.y + v.h * 0.22) / el.height, w: (v.w * 0.42) / el.width, h: (v.h * 0.72) / el.height }); }
    setDrawing(true);
    canvasRef.current.scrollIntoView({ block: 'center' });
  };
  const down = (e) => { e.currentTarget.setPointerCapture(e.pointerId); dragRef.current = at(e); };
  const move = (e) => {
    const a = dragRef.current; if (!a) return; const b = at(e);
    const z = { x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), w: Math.abs(a.x - b.x), h: Math.abs(a.y - b.y) };
    if (z.w > 0.04 && z.h > 0.04) { setZoneState(z); live.current.zone = z; dragRef.current.z = z; }
  };
  const up = () => { const z = dragRef.current?.z; dragRef.current = null; if (z) { setZone(z); setDrawing(false); } };
  const rule = (k, v) => setRules((r) => ({ ...r, [k]: { ...r[k], ...v } }));

  const report = async () => {
    setSaving(true);
    try {
      const blob = await makeReport({ snap, watch, zoneName: live.current.zoneName, logo: mark });
      const name = `tuyeni-lens-report-${new Date().toISOString().slice(0, 10)}.png`;
      const file = new File([blob], name, { type: 'image/png' });
      const touch = window.matchMedia('(pointer: coarse)').matches;
      if (touch && navigator.canShare?.({ files: [file] })) {
        try { await navigator.share({ files: [file], title: 'Tuyeni Lens session report' }); return; } catch (e) { if (e?.name === 'AbortError') return; }
      }
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    } finally { setSaving(false); }
  };

  const switchCamera = async () => {
    facingRef.current = facingRef.current === 'user' ? 'environment' : 'user';
    cancelAnimationFrame(rafRef.current);
    try { await openCamera(); loop(); } catch { setState('nocamera'); }
  };

  const toggle = (k) => {
    const next = { ...layersRef.current, [k]: !layersRef.current[k] };
    layersRef.current = next; setLayers(next);
  };

  const running = state === 'running';
  const st = snap.stats;
  const pct = (v) => (st.present > 0 ? `${Math.round((v / st.present) * 100)}%` : '0%');
  const doneCount = TASKS.filter(([k]) => snap.done[k]).length;
  const msg = MESSAGES[state];

  // Saves the event log on the visitor's own device as a spreadsheet file.
  const download = () => {
    const q = (t) => `"${String(t).replace(/"/g, '""')}"`;
    const csv = ['Time,Event,Detail', ...[...snap.events].reverse().map((e) => [clockTime(e.at), e.text, e.detail || ''].map(q).join(','))].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([`\ufeff${csv}`], { type: 'text/csv' }));
    a.download = `tuyeni-lens-log-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  return (
    <main id="main">
      <div className="wrap pb-20 pt-10 sm:pb-28 sm:pt-14">
        <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-16">
          <h1 className="t1 !text-[clamp(42px,5.6vw,84px)]">Seeing work more clearly.</h1>
          <p className="lede">Tuyeni Lens says what is happening: who is there, what they are doing and for how long. Draw a zone, choose what to be told about, and take the report with you.</p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div>
            <div className="on-blue overflow-hidden rounded-[6px] bg-navy text-white">
              <div className="relative aspect-[3/4] w-full sm:aspect-auto sm:h-[min(56vw,calc(100svh-230px))] sm:min-h-[420px]">
                <video ref={videoRef} playsInline muted className="absolute inset-0 h-full w-full object-cover opacity-0" aria-hidden="true" />
                <canvas ref={canvasRef} className={`absolute inset-0 h-full w-full object-cover transition-opacity ${running ? 'opacity-100' : 'opacity-0'}`} aria-label="Camera view with Lens overlay" />

                {!running && <LensPicture className="absolute inset-0 opacity-60 [&_img]:object-[70%_50%]" />}
                {!running && <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-navy/40" />}
                {running && drawing && (
                  <div className="absolute inset-0 cursor-crosshair touch-none" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
                    <p className="pointer-events-none absolute inset-x-0 top-16 mx-auto w-fit max-w-[90%] rounded-[4px] bg-white px-4 py-2 text-center font-semibold text-navy">Drag across the picture to draw your zone</p>
                  </div>
                )}
                {running && watch.alerts[0] && watch.now - watch.alerts[0].t < 5000 && (
                  <div role="status" className="pointer-events-none absolute inset-x-3 bottom-3 rounded-[5px] bg-ember px-4 py-3 sm:inset-x-auto sm:bottom-4 sm:right-4 sm:max-w-[360px]">
                    <p className="font-semibold">{watch.alerts[0].title}</p><p className="text-[15px]">{watch.alerts[0].detail}</p>
                  </div>
                )}
                {!running && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                    {state === 'idle' && (
                      <>
                        <button type="button" onClick={start} className="btn btn-white">Start camera</button>
                        <p className="mt-6 max-w-[34ch] text-white/85">Your browser will ask for permission. The video stays on this device.</p>
                      </>
                    )}
                    {(state === 'starting' || state === 'loading') && (
                      <div className="w-full max-w-xs" role="status" aria-live="polite">
                        <p className="font-semibold">{state === 'starting' ? 'Opening camera' : progress.phase || 'Loading models'}</p>
                        <div className="mt-4 h-2 w-full overflow-hidden rounded-[3px] bg-white/20"><div className="h-full bg-sky transition-[width] duration-200" style={{ width: `${Math.round((state === 'starting' ? 0.02 : progress.p) * 100)}%` }} /></div>
                        <p className="tnum mt-3 text-white/85">{state === 'starting' ? '' : `${Math.round(progress.p * 100)}%`}</p>
                      </div>
                    )}
                    {msg && (
                      <div className="max-w-sm" role="alert">
                        <p className="t3 !text-white">{msg[0]}</p>
                        <p className="mt-3 text-white/85">{msg[1]}</p>
                        {state !== 'unsupported' && state !== 'insecure' && <button type="button" onClick={start} className="btn btn-white btn-sm mt-6">Try again</button>}
                      </div>
                    )}
                  </div>
                )}

                {running && (
                  <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2 rounded-[4px] bg-navy/80 px-3 py-1.5 text-[14px] font-semibold sm:left-4 sm:top-4">
                    <span className="h-2 w-2 rounded-full bg-sky" />Live<span className="tnum font-normal text-white/80" data-testid="fps">{fps} fps</span>
                    {DEBUG && delegate && <span className="font-normal text-white/80">{delegate}</span>}
                  </div>
                )}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              {LAYERS.map(([k, label]) => (
                <button key={k} type="button" aria-pressed={layers[k]} onClick={() => toggle(k)}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-[5px] px-4 text-[16px] font-medium transition-colors ${layers[k] ? 'bg-royal text-white' : 'bg-wash text-navy hover:bg-[#DCEBFF]'}`}>
                  {label}
                </button>
              ))}
              <span className="ml-auto flex items-center gap-3">
                {running && canSwitch && <button type="button" onClick={switchCamera} className="btn btn-line btn-sm">Switch camera</button>}
                {running && <button type="button" onClick={stop} className="btn btn-line btn-sm">Stop</button>}
              </span>
            </div>

            <div className="mt-6">
              <div className="flex items-baseline justify-between gap-4"><h2 className="font-semibold text-navy">Timeline</h2><span className="small tnum">{watch.first ? fmtDur(watch.now - watch.first) : 'Fills in as Lens watches'}</span></div>
              <svg viewBox="0 0 1000 40" preserveAspectRatio="none" className="mt-2 block h-10 w-full rounded-[4px] bg-wash" role="img" aria-label="Activity since the camera started">
                {watch.line.map((g, i) => { const n = Math.max(1, watch.now - watch.first); return <rect key={i} x={((g.from - watch.first) / n) * 1000} y="0" width={Math.max(1, ((g.to - g.from) / n) * 1000 + 0.5)} height="40" fill={LINE_COLOURS[g.state]} />; })}
                {watch.alerts.map((a) => <rect key={a.id} x={((a.t - watch.first) / Math.max(1, watch.now - watch.first)) * 1000 - 2} y="0" width="4" height="40" fill="#C93A16" />)}
              </svg>
              <ul className="small mt-2 flex flex-wrap gap-x-5 gap-y-1">
                {LEGEND.map(([k, l]) => <li key={k} className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-[2px]" style={{ background: LINE_COLOURS[k] }} />{l}</li>)}
                <li className="flex items-center gap-1.5"><span className="h-3 w-1 bg-ember" />Alert</li>
              </ul>
            </div>

            <div className="mt-8 grid gap-6 rounded-[6px] bg-wash p-5 sm:p-7 md:grid-cols-[1fr_1.35fr] md:gap-10">
              <div>
                <h2 className="font-semibold text-navy">Zone</h2>
                <p className="mt-1 text-[16px]">Mark a place that matters, such as a counter, a till or a pump. Lens times who is there.</p>
                <label htmlFor="zname" className="mt-4 block text-[15px] font-semibold text-navy">Name</label>
                <input id="zname" maxLength={18} value={zoneName} onChange={(e) => setZoneName(e.target.value)} className="field !mt-1 !py-2" />
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <button type="button" onClick={beginZone} disabled={!running} aria-pressed={drawing} className="btn btn-sm disabled:opacity-45">{drawing ? 'Use this zone' : zone ? 'Move the zone' : 'Draw a zone'}</button>
                  {zone && <button type="button" onClick={() => { setZone(null); setDrawing(false); }} className="link">Remove</button>}
                </div>
                {!running && <p className="small mt-3">Start the camera first.</p>}
                {watch.zone && <p className="tnum mt-4 text-[16px] text-navy"><strong className="font-semibold">{watch.zone.occupied ? 'Occupied' : 'Empty'}</strong> for {fmtDur(watch.zone.held)}. {Math.round(watch.zone.share * 100)}% covered, {watch.zone.visits} {watch.zone.visits === 1 ? 'visit' : 'visits'}.</p>}
              </div>
              <fieldset>
                <legend className="font-semibold text-navy">Tell me when</legend>
                <div className="mt-2">
                  {RULES.map(([k, label, secs]) => (
                    <div key={k} className="flex min-h-[52px] items-center justify-between gap-3 border-t border-line">
                      <label className="flex min-h-[44px] flex-1 cursor-pointer items-center gap-3 text-[16px] text-navy"><input type="checkbox" checked={!!rules[k].on} onChange={(e) => rule(k, { on: e.target.checked })} className="h-5 w-5 flex-none accent-[#1A5FE8]" />{label}</label>
                      {secs && <select aria-label={`${label}, after how long`} value={rules[k].sec} onChange={(e) => rule(k, { sec: +e.target.value })} className="min-h-[40px] rounded-[5px] border-2 border-line bg-white px-2 text-[16px] text-navy">{secs.map((n) => <option key={n} value={n}>{n === 60 ? '1 min' : `${n} s`}</option>)}</select>}
                    </div>
                  ))}
                  <div className="flex min-h-[52px] items-center border-t border-line">
                    <label className="flex min-h-[44px] flex-1 cursor-pointer items-center gap-3 text-[16px] text-navy"><input type="checkbox" checked={sound} onChange={(e) => { setSound(e.target.checked); if (e.target.checked) chime(); }} className="h-5 w-5 flex-none accent-[#1A5FE8]" />Play a sound with each alert</label>
                  </div>
                </div>
              </fieldset>
            </div>
            <p className="small mt-4 flex items-start gap-2">
              <Icon name="lock" className="mt-0.5 h-4 w-4 flex-none" />Runs entirely in your browser. No video is uploaded. Alert pictures stay on this page and are gone when you close it, unless you save the report. Privacy mode paints over the person, in those pictures too.
            </p>
          </div>

          <aside aria-label="What Lens sees">
            <h2 className="font-semibold text-navy">Right now</h2>
            <p className="t3 mt-1 !text-[30px]" aria-live="polite">{running ? snap.label : 'Camera is off'}</p>
            <p className="small tnum mt-1">
              {running && snap.state !== 'away' ? `for ${fmtDur(snap.held)}, ${snap.people} ${snap.people === 1 ? 'person' : 'people'} in view` : running ? 'Step into view to begin' : 'Start the camera, then try the list below'}
            </p>
            <dl className="mt-5 grid grid-cols-2 gap-x-6 border-t border-line">
              {[['In view', fmtDur(st.present)], ['Moving', pct(st.moving)], ['Idle', fmtDur(st.idle)], ['Hand at ear', fmtDur(st.call)]].map(([k, v]) => (
                <div key={k} className="border-b border-line py-3">
                  <dt className="small">{k}</dt><dd className="tnum text-[20px] font-semibold text-navy">{v}</dd>
                </div>
              ))}
            </dl>
            {snap.objects.length > 0 && <p className="small mt-3">Objects seen: <span className="font-semibold text-navy">{snap.objects.slice(0, 6).join(', ')}</span></p>}

            <button type="button" onClick={report} disabled={!watch.first || saving} className="btn mt-6 w-[calc(100%-12px)] disabled:opacity-45">{saving ? 'Making the report' : 'Get the session report'}</button>

            {watch.alerts.length > 0 && (
              <>
                <h2 className="mt-8 flex justify-between font-semibold text-navy"><span>Alerts</span><span className="tnum font-normal text-muted">{watch.alerts.length}</span></h2>
                <ul className="mt-3 space-y-3">
                  {watch.alerts.slice(0, 4).map((a) => (
                    <li key={a.id}>
                      <button type="button" onClick={() => setOpen(open === a.id ? null : a.id)} aria-expanded={open === a.id} className={`w-full gap-3 text-left ${open === a.id ? 'block' : 'flex items-center'}`}>
                        {a.shot && <img src={a.shot} alt="" className={`rounded-[4px] object-cover ${open === a.id ? 'mb-2 w-full' : 'h-14 w-20 flex-none'}`} />}
                        <span className="block text-[15px] leading-snug"><span className="block font-semibold text-navy">{a.title}</span><span className="tnum text-muted">{clockTime(a.at)}, {a.detail}</span></span>
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}

            <h2 className="mt-8 flex justify-between font-semibold text-navy"><span>Try this</span><span className="tnum font-normal text-muted">{doneCount} of {TASKS.length}</span></h2>
            <ul className="mt-3 space-y-2.5">
              {TASKS.map(([k, label]) => (
                <li key={k} className={`flex items-center gap-3 text-[16px] ${snap.done[k] ? 'text-navy' : ''}`}>
                  <span className={`flex h-5 w-5 flex-none items-center justify-center rounded-[4px] border-2 ${snap.done[k] ? 'border-ok bg-ok' : 'border-line'}`} aria-hidden="true">
                    {snap.done[k] && <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 6.2 5 8.6l4.5-5" /></svg>}
                  </span>
                  {label}<span className="sr-only">{snap.done[k] ? ' (detected)' : ''}</span>
                </li>
              ))}
            </ul>

            <h2 className="mt-8 flex items-center justify-between font-semibold text-navy"><span>Event log</span>
              {snap.events.length > 0 && (
                <span className="flex gap-4 text-[15px]">
                  <button type="button" onClick={download} className="link">Download</button>
                  <button type="button" onClick={reset} className="link">Clear</button>
                </span>
              )}
            </h2>
            {snap.events.length === 0
              ? <p className="small mt-2">Events appear here with the time they happened. You can download them as a spreadsheet.</p>
              : (
                <ol className="mt-3 max-h-[240px] space-y-2 overflow-y-auto pr-1" tabIndex={0} aria-label="Events">
                  {snap.events.map((e, i) => (
                    <li key={`${e.at.getTime()}-${i}`} className="flex gap-3 text-[15px]">
                      <time className="tnum flex-none text-muted">{clockTime(e.at)}</time>
                      <span className="text-navy">{e.text}{e.detail && <span className="text-muted">, {e.detail}</span>}</span>
                    </li>
                  ))}
                </ol>
              )}
          </aside>
        </div>
        <span className="sr-only">{mirror ? 'Front camera, mirrored' : 'Rear camera'}</span>
      </div>

      <section id="forecourt" className="wrap pb-20 sm:pb-28 lg:pb-36">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2 className="t2">Now picture it on a forecourt.</h2>
          <p className="lede">A car has waited two minutes and an attendant is standing idle. Nobody complains, they just drive off. Change the shift and watch what happens.</p>
        </div>
        <div className="mt-10 sm:mt-14"><ForecourtScene /></div>
      </section>
      <ClosingBand title="Picture it at your site." text="A counter, a workshop, a forecourt. Tell us what you would want a camera to notice, and we can talk about a trial." cta="Ask about Lens" subject="Tuyeni Lens enquiry" />
    </main>
  );
}
