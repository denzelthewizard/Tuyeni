// Tuyeni Lab demo: a 3D dental chart. Every tooth is its own object with its own record.
// Sample patient and sample fees, for the demo only.
let THREE, OrbitControls, RoomEnvironment; // loaded on demand, so the chart works even if 3D can't

const $ = (id) => document.getElementById(id);
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nad = (n) => 'N$' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

/* ---------- conditions ---------- */
const COND = {
  healthy: { label: 'Healthy', color: null, dot: '#E9E4D8' },
  watch: { label: 'Watch', color: 0x7cc4ff, dot: '#7CC4FF' },
  decay: { label: 'Decay', color: 0xf5a623, dot: '#F5A623' },
  filled: { label: 'Filled', color: 0x3dd4f5, dot: '#3DD4F5' },
  crown: { label: 'Crown', color: 0xe9c46a, dot: '#E9C46A' },
  rootcanal: { label: 'Root canal', color: 0xb08cff, dot: '#B08CFF' },
  extract: { label: 'Extract', color: 0xff6b6b, dot: '#FF6B6B' },
  missing: { label: 'Missing', color: 0x8a94a6, dot: 'transparent' },
};

/* ---------- tooth names ---------- */
const POS = ['', 'central incisor', 'lateral incisor', 'canine', 'first premolar', 'second premolar', 'first molar', 'second molar', 'third molar (wisdom)'];
const QUAD = { 1: 'Upper right', 2: 'Upper left', 3: 'Lower left', 4: 'Lower right' };
const toothName = (fdi) => `${QUAD[Math.floor(fdi / 10)]} ${POS[fdi % 10]}`;

/* ---------- sample chart ---------- */
const CHART = {
  11: { c: 'crown', find: 'Porcelain crown, margins sound.', hist: ['2024 · Porcelain crown placed'], plan: null },
  21: { c: 'watch', find: 'Small chip on the biting edge. No sensitivity.', hist: ['2025 · Chip noted at check-up'], plan: { p: 'Composite bonding', fee: 950, st: 'Proposed' } },
  14: { c: 'healthy', find: 'No findings.', hist: [], plan: null },
  16: { c: 'filled', find: 'Composite filling, occlusal surface. Intact.', hist: ['2023 · Composite filling (O)'], plan: null },
  24: { c: 'watch', find: 'Early enamel lesion on the distal surface.', hist: [], plan: { p: 'Fluoride varnish, review in 6 months', fee: 380, st: 'Booked' } },
  26: { c: 'decay', find: 'Occlusal decay into dentine. Mild sensitivity to cold.', hist: ['2026 · Bitewing X-ray'], plan: { p: 'Composite filling (O)', fee: 1150, st: 'Booked · 12 Dec' } },
  36: { c: 'rootcanal', find: 'Root canal treated. Large filling, cusp at risk.', hist: ['2025 · Root canal treatment', '2025 · Temporary filling'], plan: { p: 'Full crown', fee: 6800, st: 'Proposed' } },
  37: { c: 'filled', find: 'Old amalgam filling with a worn margin.', hist: ['2014 · Amalgam filling (MO)'], plan: { p: 'Replace with composite', fee: 1400, st: 'Proposed' } },
  46: { c: 'missing', find: 'Extracted. Bone level good for an implant.', hist: ['2022 · Extraction'], plan: { p: 'Implant and crown', fee: 18500, st: 'Quote sent' } },
  38: { c: 'extract', find: 'Partly erupted wisdom tooth. Gum keeps getting inflamed.', hist: ['2026 · Panoramic X-ray'], plan: { p: 'Surgical extraction', fee: 2400, st: 'Referred' } },
  48: { c: 'extract', find: 'Impacted wisdom tooth, angled towards 47.', hist: ['2026 · Panoramic X-ray'], plan: { p: 'Surgical extraction', fee: 2400, st: 'Referred' } },
  45: { c: 'watch', find: 'Gum recession on the cheek side, 2 mm.', hist: [], plan: null },
};
const DONE_AS = { decay: 'filled', watch: 'healthy', rootcanal: 'crown', extract: 'missing', filled: 'filled', missing: 'missing' };
const rec = (fdi) => CHART[fdi] || (CHART[fdi] = { c: 'healthy', find: 'No findings.', hist: [], plan: null });

/* ---------- 2D chart (always works, also on phones without WebGL) ---------- */
const ROWS = [[18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28], [48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38]];
let selected = 36;
let api = null; // 3D hooks, if WebGL runs

function renderGrid() {
  $('odo').innerHTML = ROWS.map((r, i) => `<div class="odo-row" role="group" aria-label="${i ? 'Lower' : 'Upper'} teeth">${r.map((f) => {
    const c = rec(f).c; return `<button class="odo-t${f === selected ? ' on' : ''}${c === 'missing' ? ' gone' : ''}" data-fdi="${f}" aria-label="Tooth ${f}, ${esc(COND[c].label)}" aria-pressed="${f === selected}"><i style="background:${COND[c].dot}"></i>${f}</button>`;
  }).join('')}</div>`).join('');
}
function renderPanel() {
  const r = rec(selected); const cond = COND[r.c];
  $('dTooth').textContent = `Tooth ${selected}`;
  $('dName').textContent = toothName(selected);
  $('dCond').textContent = cond.label; $('dCond').style.setProperty('--c', cond.dot === 'transparent' ? '#8A94A6' : cond.dot);
  $('dFind').textContent = r.find;
  $('dHist').innerHTML = r.hist.length ? r.hist.map((h) => `<li>${esc(h)}</li>`).join('') : '<li class="muted">No treatment history.</li>';
  const p = r.plan;
  $('dPlan').innerHTML = p ? `<div class="plan-row"><div><p class="plan-p">${esc(p.p)}</p><p class="plan-s">${esc(p.st)}</p></div><p class="plan-f">${nad(p.fee)}</p></div>` : '<p class="muted">Nothing planned for this tooth.</p>';
  $('dDone').hidden = !p || p.st === 'Done';
  const items = Object.values(CHART).filter((x) => x.plan && x.plan.st !== 'Done');
  $('dSum').textContent = `${items.length} items · ${nad(items.reduce((a, x) => a + x.plan.fee, 0))}`;
  renderGrid();
}
function select(fdi, fromScene) {
  selected = fdi; renderPanel();
  if (api) api.highlight(fdi, !fromScene);
}
$('odo').addEventListener('click', (e) => { const b = e.target.closest('[data-fdi]'); if (b) select(Number(b.dataset.fdi)); });
$('dDone').addEventListener('click', () => {
  const r = rec(selected); if (!r.plan) return;
  r.hist.push(`2026 · ${r.plan.p}`); r.plan.st = 'Done'; r.c = DONE_AS[r.c] || r.c;
  if (r.c === 'missing' && r.plan.p.startsWith('Implant')) r.c = 'crown';
  r.find = 'Treatment completed today.';
  renderPanel(); if (api) api.recolor(selected);
});
renderPanel();

/* ---------- 3D ---------- */
const DIM = { // mesio-distal width, bucco-lingual depth, crown height, root length, roots
  1: [0.86, 0.7, 1.05, 1.35, 1], 2: [0.68, 0.62, 0.92, 1.25, 1], 3: [0.78, 0.8, 1.05, 1.7, 1],
  4: [0.7, 0.86, 0.84, 1.3, 1], 5: [0.68, 0.84, 0.8, 1.3, 1], 6: [1.04, 1.06, 0.74, 1.2, 3], 7: [0.96, 1.0, 0.7, 1.15, 3], 8: [0.88, 0.95, 0.66, 1.0, 2],
};
const LOWER = { 1: [0.54, 0.6, 0.9, 1.2, 1], 2: [0.6, 0.62, 0.9, 1.25, 1] };

function crownGeo(pos, w, d, h) {
  const g = new THREE.SphereGeometry(0.5, 40, 28);
  const p = g.attributes.position; const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    let x = v.x * 2, y = v.y * 2, z = v.z * 2; // -1..1
    const top = (y + 1) / 2; // 0 at the gum, 1 at the biting surface
    // squarer sides for molars and premolars
    const sq = pos >= 4 ? 0.45 : 0.2;
    const m = Math.max(Math.abs(x), Math.abs(z), 1e-4); const r = Math.hypot(x, z) || 1e-4;
    const k = 1 + sq * (r / m - 1) * 0.6; x *= k; z *= k;
    if (pos <= 2) { z *= 0.35 + 0.65 * (1 - top ** 1.4); y = y * 1.0; } // flat incisal edge
    if (pos === 3) { y += 0.28 * Math.max(0, top - 0.55) * (1 - Math.min(1, Math.abs(x))) * 2.2; z *= 0.55 + 0.45 * (1 - top); }
    if (pos >= 4 && top > 0.62) { // cusps
      const c = pos >= 6 ? Math.cos(x * 3.2) * Math.cos(z * 3.2) : Math.cos(z * 2.6);
      y += 0.09 * c * (top - 0.62) * 3;
    }
    if (top < 0.18) { x *= 0.86 + top * 0.8; z *= 0.86 + top * 0.8; } // cervical neck
    p.setXYZ(i, (x / 2) * w, (y / 2 + 0.5) * h, (z / 2) * d);
  }
  g.computeVertexNormals();
  return g;
}
function rootGeo(len, r) { const g = new THREE.CylinderGeometry(r, r * 0.25, len, 14, 1, true); g.translate(0, -len / 2, 0); return g; }

function initThree() {
  const canvas = $('jaw'); const box = canvas.parentElement;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch (e) { return null; }
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 3.2, 14.5);
  const controls = new OrbitControls(camera, canvas);
  controls.target.set(0, 0, -2.6); controls.enablePan = false; controls.enableDamping = true;
  controls.minDistance = 8; controls.maxDistance = 22; controls.autoRotate = !matchMedia('(prefers-reduced-motion: reduce)').matches; controls.autoRotateSpeed = 0.6;
  controls.addEventListener('start', () => { controls.autoRotate = false; });
  scene.add(new THREE.HemisphereLight(0xdfefff, 0x1a1020, 0.9));
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(4, 8, 10); scene.add(key);
  const rim = new THREE.DirectionalLight(0x3dd4f5, 1.2); rim.position.set(-6, 2, -8); scene.add(rim);

  const enamel = new THREE.MeshPhysicalMaterial({ color: 0xf2ede2, roughness: 0.32, clearcoat: 0.7, clearcoatRoughness: 0.25, sheen: 0.3, sheenColor: 0xffffff });
  const rootMat = new THREE.MeshStandardMaterial({ color: 0xe2cfa6, roughness: 0.6 });
  const gumMat = new THREE.MeshPhysicalMaterial({ color: 0xd9727f, roughness: 0.45, clearcoat: 0.4, clearcoatRoughness: 0.4 });
  const teeth = new Map(); const picks = [];

  function archPoints(scale) { // half arch, from the midline backwards
    const pts = []; const N = 400;
    for (let i = 0; i <= N; i++) { const t = (i / N) * 1.75; pts.push(new THREE.Vector3(3.15 * scale * Math.sin(t), 0, 4.6 * scale * (Math.cos(t) - 1))); }
    const s = [0]; for (let i = 1; i < pts.length; i++) s.push(s[i - 1] + pts[i].distanceTo(pts[i - 1]));
    return { at(len) { let i = s.findIndex((x) => x >= len); if (i < 1) i = 1; const f = (len - s[i - 1]) / (s[i] - s[i - 1] || 1); return { p: pts[i - 1].clone().lerp(pts[i], f), tan: pts[i].clone().sub(pts[i - 1]).normalize() }; } };
  }
  function buildJaw(upper) {
    const group = new THREE.Group(); const arch = archPoints(upper ? 1.06 : 0.97);
    const gumPts = { 1: [], [-1]: [] };
    for (const side of [1, -1]) {
      let s = 0.02;
      for (let pos = 1; pos <= 8; pos++) {
        const [w, d, h, rl, nr] = (!upper && LOWER[pos]) || DIM[pos];
        const { p, tan } = arch.at(s + w / 2); s += w + 0.035;
        const quad = upper ? (side === 1 ? 2 : 1) : (side === 1 ? 3 : 4);
        const fdi = quad * 10 + pos;
        const tooth = new THREE.Group();
        const crown = new THREE.Mesh(crownGeo(pos, w, d, h), enamel.clone()); crown.userData.fdi = fdi;
        tooth.add(crown); picks.push(crown);
        const roots = [];
        for (let r = 0; r < nr; r++) {
          const m = new THREE.Mesh(rootGeo(rl, nr > 1 ? 0.2 : 0.26), rootMat);
          if (nr > 1) m.position.x = (r - (nr - 1) / 2) * (w * 0.36);
          if (nr === 3 && r === 1) { m.position.z = -d * 0.22; m.position.x = 0; }
          tooth.add(m); roots.push(m);
        }
        const ring = new THREE.Mesh(new THREE.TorusGeometry(Math.max(w, d) * 0.52, 0.045, 10, 40), new THREE.MeshBasicMaterial({ color: 0xffffff }));
        ring.rotation.x = Math.PI / 2; ring.position.y = 0.06; ring.scale.set(w / Math.max(w, d), d / Math.max(w, d), 1); tooth.add(ring);
        const ghost = new THREE.Mesh(crownGeo(pos, w, d, h), new THREE.MeshBasicMaterial({ color: 0x8a94a6, wireframe: true, transparent: true, opacity: 0.25 }));
        ghost.visible = false; ghost.userData.fdi = fdi; tooth.add(ghost);
        tooth.position.copy(p); tooth.position.x *= side;
        tooth.rotation.order = 'YXZ';
        tooth.rotation.y = side === 1 ? Math.atan2(-tan.z, tan.x) : Math.atan2(-tan.z, -tan.x);
        if (upper) { tooth.rotation.x = Math.PI; tooth.position.y = 1.62; } else tooth.position.y = -1.62;
        group.add(tooth);
        teeth.set(fdi, { tooth, crown, roots, ring, ghost, base: crown.material.color.clone() });
        gumPts[side].push(new THREE.Vector3(p.x * side, upper ? 1.78 : -1.78, p.z - 0.02));
      }
    }
    const path = [...gumPts[1].slice().reverse(), ...gumPts[-1]];
    const gum = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(path), 160, 0.62, 18, false), gumMat);
    gum.scale.set(1, 0.85, 1); gum.position.y = (upper ? 1 : -1) * 0.27;
    group.add(gum);
    return group;
  }
  scene.add(buildJaw(true)); scene.add(buildJaw(false));

  function recolor(fdi) {
    const t = teeth.get(fdi); if (!t) return; const c = rec(fdi).c;
    const missing = c === 'missing';
    t.crown.visible = !missing; t.roots.forEach((r) => (r.visible = !missing)); t.ghost.visible = missing;
    t.ring.visible = !!COND[c].color && !missing; if (COND[c].color) t.ring.material.color.setHex(COND[c].color);
    t.crown.material.color.copy(t.base);
    if (c === 'crown') t.crown.material.color.setHex(0xf6e7bf);
    if (c === 'decay') t.crown.material.color.lerp(new THREE.Color(0xc98a3a), 0.25);
    if (c === 'filled') t.crown.material.color.lerp(new THREE.Color(0xb8c7d6), 0.25);
  }
  for (const fdi of teeth.keys()) recolor(fdi);

  let hover = null;
  function paint() {
    for (const [fdi, t] of teeth) {
      const on = fdi === selected, hv = fdi === hover;
      t.crown.material.emissive.setHex(on ? 0x1a7fa8 : hv ? 0x0e3a4a : 0x000000);
      t.crown.material.emissiveIntensity = on ? 0.55 : hv ? 0.4 : 0;
      t.tooth.scale.setScalar(on ? 1.08 : 1);
      t.ghost.material.opacity = on ? 0.6 : 0.25;
    }
  }
  paint();

  const ray = new THREE.Raycaster(); const ptr = new THREE.Vector2();
  let down = null;
  const hit = (e) => {
    const r = canvas.getBoundingClientRect();
    ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ptr, camera);
    const ghosts = [...teeth.values()].filter((t) => t.ghost.visible).map((t) => t.ghost);
    const h = ray.intersectObjects([...picks.filter((m) => m.visible), ...ghosts], false)[0];
    return h ? h.object.userData.fdi : null;
  };
  canvas.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; });
  canvas.addEventListener('pointerup', (e) => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
    const f = hit(e); if (f) { controls.autoRotate = false; select(f, true); paint(); }
  });
  canvas.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; const f = hit(e); if (f !== hover) { hover = f; canvas.style.cursor = f ? 'pointer' : 'grab'; paint(); } });

  function size() { const w = box.clientWidth, h = box.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w < 520 ? 44 : 32; camera.updateProjectionMatrix(); }
  const ro = new ResizeObserver(size); ro.observe(box); size();
  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(box);
  renderer.setAnimationLoop(() => { if (!visible) return; controls.update(); renderer.render(scene, camera); });
  box.classList.add('live');
  return { highlight(fdi) { paint(); }, recolor(fdi) { recolor(fdi); paint(); } };
}

(async () => {
  try {
    const [t, oc, re] = await Promise.all([import('three'), import('three/addons/controls/OrbitControls.js'), import('three/addons/environments/RoomEnvironment.js')]);
    THREE = t; OrbitControls = oc.OrbitControls; RoomEnvironment = re.RoomEnvironment;
    api = initThree();
  } catch (e) { api = null; }
  if (!api) $('jawNote').textContent = 'This browser can’t show the 3D view. The chart below works the same way.';
})();
