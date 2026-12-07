// The book, in 3D: drag to turn it, press "Look inside" to open the cover.
const box = document.getElementById('book3d');
const canvas = document.getElementById('bookCanvas');
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

function insideCover(THREE) {
  const c = document.createElement('canvas'); c.width = 604; c.height = 936; const x = c.getContext('2d');
  x.fillStyle = '#F3ECDD'; x.fillRect(0, 0, c.width, c.height);
  x.fillStyle = '#0B1F3A'; x.font = '600 26px Georgia, serif'; x.textAlign = 'center';
  x.fillText('For everyone with a stake', 302, 380); x.fillText('in Namibia’s next chapter.', 302, 418);
  x.fillStyle = '#A8781F'; x.fillRect(272, 460, 60, 2);
  x.font = 'italic 20px Georgia, serif'; x.fillStyle = '#4A5568'; x.fillText('Stanley Benjamin Similo', 302, 510);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function firstPage(THREE) {
  const c = document.createElement('canvas'); c.width = 604; c.height = 936; const x = c.getContext('2d');
  x.fillStyle = '#FBF7EE'; x.fillRect(0, 0, c.width, c.height);
  x.fillStyle = '#A8781F'; x.font = '600 18px Arial, sans-serif'; x.fillText('THIS BOOK OFFERS YOU', 60, 120);
  const items = [
    ['A clear overview', 'of Namibia’s economy, sectors and resources, with the latest data.'],
    ['Insight into key opportunities', 'in mining, oil and gas, renewable energy, agriculture, tourism, logistics and digital innovation.'],
    ['Practical guidance', 'on the business environment, regulations, financing, the labour market and investment processes.'],
    ['Real-world examples', 'of partnerships that drive profit and purpose.'],
    ['A focus on sustainability', 'local content, skills and community impact.'],
  ];
  let y = 190;
  const wrap = (s, maxW) => { const w = s.split(' '); const out = []; let l = ''; for (const k of w) { const t = l ? l + ' ' + k : k; if (x.measureText(t).width > maxW) { out.push(l); l = k; } else l = t; } out.push(l); return out; };
  for (const [h, b] of items) {
    x.fillStyle = '#0B1F3A'; x.font = '700 24px Georgia, serif'; x.fillText(h, 60, y); y += 34;
    x.fillStyle = '#4A5568'; x.font = '19px Arial, sans-serif';
    for (const l of wrap(b, 480)) { x.fillText(l, 60, y); y += 27; }
    y += 30;
  }
  x.fillStyle = '#C8602C'; x.fillRect(60, y, 48, 3);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function pageEdges(THREE, vertical) {
  const c = document.createElement('canvas'); c.width = vertical ? 64 : 512; c.height = vertical ? 512 : 64; const x = c.getContext('2d');
  x.fillStyle = '#EFE6D2'; x.fillRect(0, 0, c.width, c.height);
  for (let i = 0; i < 160; i++) { x.fillStyle = `rgba(120,100,70,${0.05 + Math.random() * 0.08})`; if (vertical) x.fillRect(Math.random() * 64, 0, 1, 512); else x.fillRect(0, Math.random() * 64, 512, 1); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function shadowTex(THREE) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
  const g = x.createRadialGradient(128, 128, 10, 128, 128, 128); g.addColorStop(0, 'rgba(0,0,0,.55)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = g; x.fillRect(0, 0, 256, 256); return new THREE.CanvasTexture(c);
}

async function init() {
  const THREE = await import('three');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50); camera.position.set(0, 0.1, 6.4);
  scene.add(new THREE.AmbientLight(0xfff1dd, 0.75));
  const key = new THREE.DirectionalLight(0xffe2b8, 2.2); key.position.set(3, 3, 4); scene.add(key);
  const rim = new THREE.DirectionalLight(0xd9a441, 1.6); rim.position.set(-4, 1, -3); scene.add(rim);
  const fill = new THREE.DirectionalLight(0x9ec3ff, 0.5); fill.position.set(-3, -2, 3); scene.add(fill);

  const L = new THREE.TextureLoader();
  const load = (u) => new Promise((ok, no) => L.load(u, (t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy(); ok(t); }, undefined, no));
  const [front, back, spine] = await Promise.all([load('/assets/front.jpg'), load('/assets/back.jpg'), load('/assets/spine.jpg')]);

  const W = 1.29, H = 2.0, D = 0.16, C = 0.018;
  const book = new THREE.Group(); scene.add(book);
  const plain = (hex) => new THREE.MeshStandardMaterial({ color: hex, roughness: 0.6 });
  const coverEdge = plain(0x0b1f3a);
  // pages block
  const edgeV = new THREE.MeshStandardMaterial({ map: pageEdges(THREE, true), roughness: 0.9 });
  const edgeH = new THREE.MeshStandardMaterial({ map: pageEdges(THREE, false), roughness: 0.9 });
  const pageFace = new THREE.MeshStandardMaterial({ map: firstPage(THREE), roughness: 0.85 });
  const pages = new THREE.Mesh(new THREE.BoxGeometry(W - 0.05, H - 0.05, D - 2 * C), [edgeV, plain(0xefe6d2), edgeH, edgeH, pageFace, plain(0xefe6d2)]);
  pages.position.x = 0.01; book.add(pages);
  // back cover
  const backM = new THREE.MeshStandardMaterial({ map: back, roughness: 0.45 });
  const backCover = new THREE.Mesh(new THREE.BoxGeometry(W, H, C), [coverEdge, coverEdge, coverEdge, coverEdge, plain(0xf3ecdd), backM]);
  backCover.position.z = -D / 2 + C / 2; book.add(backCover);
  // spine
  const spineM = new THREE.MeshStandardMaterial({ map: spine, roughness: 0.45 });
  const sp = new THREE.Mesh(new THREE.PlaneGeometry(D, H), spineM); sp.rotation.y = -Math.PI / 2; sp.position.x = -W / 2; book.add(sp);
  // front cover on a hinge at the spine
  const hinge = new THREE.Group(); hinge.position.set(-W / 2, 0, D / 2 - C / 2); book.add(hinge);
  const frontM = new THREE.MeshStandardMaterial({ map: front, roughness: 0.42 });
  const inside = new THREE.MeshStandardMaterial({ map: insideCover(THREE), roughness: 0.8 });
  const cover = new THREE.Mesh(new THREE.BoxGeometry(W, H, C), [coverEdge, coverEdge, coverEdge, coverEdge, frontM, inside]);
  cover.position.x = W / 2; hinge.add(cover);
  // soft shadow
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.1), new THREE.MeshBasicMaterial({ map: shadowTex(THREE), transparent: true, depthWrite: false }));
  sh.rotation.x = -Math.PI / 2; sh.position.y = -H / 2 - 0.22; scene.add(sh);

  let rotY = -0.45, rotX = 0.06, velY = 0, dragging = false, lastX = 0, lastY = 0, open = 0, openTarget = 0, idle = 0;
  canvas.addEventListener('pointerdown', (e) => { dragging = true; lastX = e.clientX; lastY = e.clientY; canvas.setPointerCapture(e.pointerId); idle = 0; });
  canvas.addEventListener('pointermove', (e) => { if (!dragging) return; const dx = e.clientX - lastX, dy = e.clientY - lastY; lastX = e.clientX; lastY = e.clientY; velY = dx * 0.008; rotY += velY; rotX = Math.max(-0.4, Math.min(0.4, rotX + dy * 0.004)); });
  const up = () => { dragging = false; }; canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  const btn = document.getElementById('lookInside');
  btn.addEventListener('click', () => { openTarget = openTarget ? 0 : 1; btn.textContent = openTarget ? 'Close the book' : 'Look inside'; btn.setAttribute('aria-pressed', !!openTarget); });

  function size() { const w = box.clientWidth, h = box.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.position.z = w / h < 0.8 ? 8.2 : 6.4; camera.updateProjectionMatrix(); }
  new ResizeObserver(size).observe(box); size();
  let visible = true; new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(box);
  const clock = new THREE.Clock();
  renderer.setAnimationLoop(() => {
    if (!visible) return;
    const dt = Math.min(0.05, clock.getDelta()), t = clock.elapsedTime;
    idle += dt;
    if (!dragging) { velY *= 0.92; rotY += velY; }
    // when open, turn the spread towards the reader; when idle, drift back to a three-quarter view
    const restY = openTarget ? 0.32 : -0.45 + (RM ? 0 : Math.sin(t * 0.4) * 0.12);
    if (!dragging && idle > 2.5) rotY += (restY - rotY) * 0.02;
    open += (openTarget - open) * (RM ? 1 : 0.06);
    hinge.rotation.y = -open * Math.PI * 0.86;
    book.position.x = open * 0.62;
    book.rotation.set(rotX, rotY, 0);
    book.position.y = RM ? 0 : Math.sin(t * 0.9) * 0.05;
    renderer.render(scene, camera);
  });
  box.classList.add('live');
}
init().catch(() => { box.classList.add('fallback'); });
