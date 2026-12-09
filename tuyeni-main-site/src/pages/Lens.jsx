import { useCallback, useEffect, useRef, useState } from 'react';
import usePageTitle from '../components/usePageTitle.js';
import HeroBackdrop from '../components/HeroBackdrop.jsx';
import Icon from '../components/Icons.jsx';
import { drawMask, drawPose, drawBoxes, drawTag } from '../lens/draw.js';
import { createTracker, TASKS, fmtDur } from '../lens/activity.js';

const DEBUG = typeof location !== 'undefined' && /[?&]debug/.test(location.search);

const LAYERS = [
  ['seg', 'Segmentation'],
  ['pose', 'Pose'],
  ['obj', 'Objects'],
  ['privacy', 'Privacy mode'],
];

const EMPTY = { state: 'away', label: 'Nobody in view', held: 0, people: 0, stats: { present: 0, moving: 0, idle: 0, call: 0 }, events: [], done: {}, objects: [] };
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
    const every = eng.objModel === 'lite2' ? 3 : 2; let pen = null; let penHits = 0; const streak = {}; let raw = [];
    // An object must be seen clearly, several checks in a row, before it is shown. Stops one-frame guesses.
    const MIN = { laptop: 0.65, tv: 0.6, book: 0.55, keyboard: 0.55 }; const NEED = 4; let clsTs = 0; let clsOn = !!eng.cls;
    const isMirror = facingRef.current === 'user';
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
      } catch { /* skip a bad frame */ }
      if (DEBUG && frame % 30 === 0) console.info('lens frame ms', Math.round(performance.now() - ts));
      frame++;
      ctx.save();
      if (isMirror) { ctx.translate(W, 0); ctx.scale(-1, 1); }
      ctx.drawImage(video, 0, 0, W, H);
      ctx.restore();
      ctx.fillStyle = 'rgba(10, 14, 22, 0.18)'; ctx.fillRect(0, 0, W, H);
      if ((L.seg || L.privacy) && conf) drawMask(ctx, conf, mw, mh, W, H, isMirror, L.privacy);
      if (L.obj) drawBoxes(ctx, dets, W, H, W, isMirror);
      if (L.pose) drawPose(ctx, poses, eng.connections, W, H, isMirror, !reduced);
      if (sn.state !== 'away') drawTag(ctx, sn.head, sn.label, sn.held >= 1000 ? fmtDur(sn.held) : '', W, H, isMirror);
      const now = performance.now(); const dt = now - last; last = now;
      ema = ema ? ema * 0.9 + dt * 0.1 : dt;
      if (now - shown > 500) { shown = now; setFps(Math.round(1000 / ema)); }
      if (now - pushed > 250) { pushed = now; setSnap({ ...sn, stats: { ...sn.stats }, done: { ...sn.done } }); }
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
  const reset = () => { trackerRef.current = null; setSnap(EMPTY); if (state === 'running') { cancelAnimationFrame(rafRef.current); loop(); } };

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

  return (
    <main className="pt-[72px]">
      <section className="relative overflow-hidden">
        <HeroBackdrop intensity="soft" />
        <div className="wrap relative z-10 pb-10 pt-12 sm:pt-16">
          <p className="label flex items-center gap-3"><span className="jewel h-px w-8" />Tuyeni Lens<span className="text-white/25">/</span>Live demo</p>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="display text-[44px] text-white sm:text-[72px]">Tuyeni Lens</h1>
              <p className="lede mt-3">Seeing work more clearly.</p>
              <p className="body mt-3 max-w-xl">Most camera AI draws boxes. Lens says what is happening: who is there, what they are doing and for how long.</p>
            </div>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="relative overflow-hidden rounded-[18px] border border-white/10 bg-[#070A12] shadow-[0_60px_120px_-40px_rgba(0,0,0,0.9)]">
            <div className="jewel absolute inset-x-0 top-0 z-10 h-px opacity-70" />
            <div className="relative aspect-[3/4] w-full sm:aspect-auto sm:h-[min(52vw,calc(100svh-330px))] sm:min-h-[420px]">
              <video ref={videoRef} playsInline muted className="absolute inset-0 h-full w-full object-cover opacity-0" aria-hidden="true" />
              <canvas ref={canvasRef} className={`absolute inset-0 h-full w-full object-cover transition-opacity ${running ? 'opacity-100' : 'opacity-0'}`} aria-label="Camera view with Lens overlay" />

              {!running && (
                <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center" style={{ background: 'radial-gradient(60% 60% at 50% 45%, rgba(26,95,232,0.18), transparent 70%)' }}>
                  <div className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)', backgroundSize: '48px 48px' }} />
                  {(state === 'idle') && (
                    <>
                      <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-white/15">
                        <span className="jewel h-2.5 w-2.5 rounded-full" />
                      </span>
                      <button type="button" onClick={start} className="btn-solid relative mt-8">Start camera</button>
                    </>
                  )}
                  {(state === 'starting' || state === 'loading') && (
                    <div className="relative w-full max-w-xs" role="status" aria-live="polite">
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist">{state === 'starting' ? 'Opening camera' : progress.phase || 'Loading models'}</p>
                      <div className="mt-4 h-px w-full bg-white/10"><div className="jewel h-px transition-[width] duration-200" style={{ width: `${Math.round((state === 'starting' ? 0.02 : progress.p) * 100)}%` }} /></div>
                      <p className="mt-3 font-mono text-[11px] tabular-nums text-white/60">{state === 'starting' ? '' : `${Math.round(progress.p * 100)}%`}</p>
                    </div>
                  )}
                  {msg && (
                    <div className="relative max-w-sm" role="alert">
                      <p className="font-display text-[22px] font-medium text-white">{msg[0]}</p>
                      <p className="body mt-3">{msg[1]}</p>
                      {state !== 'unsupported' && state !== 'insecure' && <button type="button" onClick={start} className="btn-line mt-6">Try again</button>}
                    </div>
                  )}
                </div>
              )}

              {running && (
                <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2 rounded-full bg-[#0A0E16]/70 px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/80 backdrop-blur sm:left-4 sm:top-4">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#3DD4F5]" />Live<span className="text-white/30">·</span><span className="tabular-nums" data-testid="fps">{fps} fps</span>
                  {delegate && <><span className="text-white/30">·</span>{delegate}</>}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-white/10 px-3 py-3 sm:px-4">
              {LAYERS.map(([k, label]) => (
                <button key={k} type="button" aria-pressed={layers[k]} onClick={() => toggle(k)}
                  className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${layers[k] ? 'border-[#3DD4F5]/60 bg-[#3DD4F5]/10 text-white' : 'border-white/12 text-mist hover:text-white'}`}>
                  {label}
                </button>
              ))}
              <span className="ml-auto flex items-center gap-2">
                {running && canSwitch && <button type="button" onClick={switchCamera} className="btn-line !h-9 !px-3.5 text-[13px]">Switch camera</button>}
                {running && <button type="button" onClick={stop} className="btn-line !h-9 !px-3.5 text-[13px]">Stop</button>}
              </span>
            </div>
          </div>

          <aside className="flex flex-col gap-4" aria-label="What Lens sees">
            <div className="rounded-[14px] border border-white/10 bg-[#070A12] p-4">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-mist">Right now</p>
              <p className="mt-2 font-display text-[26px] font-medium leading-tight text-white" aria-live="polite">{running ? snap.label : 'Camera is off'}</p>
              <p className="mt-1 font-mono text-[12px] tabular-nums text-mist">
                {running && snap.state !== 'away' ? `for ${fmtDur(snap.held)} · ${snap.people} ${snap.people === 1 ? 'person' : 'people'} in view` : running ? 'Step into view to begin' : 'Start the camera, then try the list below'}
              </p>
              <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-white/10 pt-4">
                {[['In view', fmtDur(st.present)], ['Moving', pct(st.moving)], ['Idle', fmtDur(st.idle)], ['Hand at ear', fmtDur(st.call)]].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-[12px] text-mist">{k}</dt>
                    <dd className="font-mono text-[15px] tabular-nums text-white">{v}</dd>
                  </div>
                ))}
              </dl>
              {snap.objects.length > 0 && <p className="mt-3 border-t border-white/10 pt-3 text-[12.5px] text-mist">Objects seen: <span className="text-white/85">{snap.objects.slice(0, 6).join(', ')}</span></p>}
            </div>

            <div className="rounded-[14px] border border-white/10 bg-[#070A12] p-4">
              <p className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.14em] text-mist"><span>Try this</span><span className="tabular-nums">{doneCount} of {TASKS.length}</span></p>
              <ul className="mt-3 space-y-2.5">
                {TASKS.map(([k, label]) => (
                  <li key={k} className={`flex items-center gap-3 text-[14px] ${snap.done[k] ? 'text-white' : 'text-mist'}`}>
                    <span className={`flex h-4 w-4 flex-none items-center justify-center rounded-full border ${snap.done[k] ? 'border-[#3DD4F5] bg-[#3DD4F5]' : 'border-white/25'}`} aria-hidden="true">
                      {snap.done[k] && <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" stroke="#0A0E16" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 6.2 5 8.6l4.5-5" /></svg>}
                    </span>
                    {label}<span className="sr-only">{snap.done[k] ? ' (detected)' : ''}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex min-h-0 flex-1 flex-col rounded-[14px] border border-white/10 bg-[#070A12] p-4">
              <p className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.14em] text-mist"><span>Event log</span>
                {snap.events.length > 0 && <button type="button" onClick={reset} className="normal-case tracking-normal text-mist underline-offset-2 hover:text-white hover:underline">Clear</button>}
              </p>
              {snap.events.length === 0
                ? <p className="mt-3 text-[13px] text-mist">Events appear here with the time they happened.</p>
                : (
                  <ol className="mt-3 max-h-[220px] space-y-2 overflow-y-auto pr-1 lg:max-h-[260px]">
                    {snap.events.map((e, i) => (
                      <li key={`${e.at.getTime()}-${i}`} className="flex gap-3 text-[13px]">
                        <time className="flex-none font-mono text-[11.5px] tabular-nums text-mist">{clockTime(e.at)}</time>
                        <span className="text-white/90">{e.text}{e.detail && <span className="text-mist"> · {e.detail}</span>}</span>
                      </li>
                    ))}
                  </ol>
                )}
            </div>
          </aside>
          </div>

          <p className="mt-5 flex items-center gap-2 text-[13px] text-mist">
            <Icon name="lock" className="h-3.5 w-3.5" />Runs entirely in your browser. No video is uploaded or stored. Privacy mode paints over the person, so only the activity is shown.
          </p>
          <span className="sr-only">{mirror ? 'Front camera, mirrored' : 'Rear camera'}</span>
        </div>
      </section>
    </main>
  );
}
