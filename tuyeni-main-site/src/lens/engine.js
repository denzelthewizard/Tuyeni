// In-browser vision for the Tuyeni Lens demo. Everything loads from /lens-models on this site;
// frames never leave the page.
import { FilesetResolver, ImageSegmenter, PoseLandmarker, ObjectDetector } from '@mediapipe/tasks-vision';

const BASE = `${import.meta.env.BASE_URL}lens-models`;
export const MODELS = {
  seg: { file: 'selfie_segmenter.tflite', label: 'Segmentation' },
  pose: { file: 'pose_landmarker_lite.task', label: 'Pose' },
  obj: { file: 'efficientdet_lite0.tflite', label: 'Objects' },
};

async function fetchWithProgress(url, onBytes) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Could not load ${url}`);
  const total = Number(res.headers.get('content-length')) || 0;
  if (!res.body || !total) { const b = new Uint8Array(await res.arrayBuffer()); onBytes(b.length, b.length); return b; }
  const reader = res.body.getReader();
  const chunks = []; let got = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value); got += value.length; onBytes(got, total);
  }
  const out = new Uint8Array(got); let o = 0;
  for (const c of chunks) { out.set(c, o); o += c.length; }
  return out;
}

// ?delegate=cpu forces the CPU path (for testing).
// A software WebGL renderer (SwiftShader, llvmpipe) is far slower than the CPU path, so skip the GPU there.
function softwareGL() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2') || document.createElement('canvas').getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const r = String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
    return /swiftshader|llvmpipe|software|basic render/i.test(r);
  } catch { return true; }
}
const forced = typeof location !== 'undefined' ? (location.search.match(/[?&]delegate=(cpu|gpu)/i) || [])[1] : '';
const ORDER = forced ? [forced.toUpperCase()] : softwareGL() ? ['CPU'] : ['GPU', 'CPU'];

async function make(Task, fileset, buffer, extra) {
  for (const delegate of ORDER) {
    try {
      const t = await Task.createFromOptions(fileset, { baseOptions: { modelAssetBuffer: buffer, delegate }, runningMode: 'VIDEO', ...extra });
      return { task: t, delegate };
    } catch (e) {
      if (delegate === 'CPU') throw e;
    }
  }
  return null;
}

/** Loads the runtime and all three models. onProgress(0..1, phase). */
export async function loadLens(onProgress) {
  const keys = Object.keys(MODELS);
  const got = Object.fromEntries(keys.map((k) => [k, 0]));
  const tot = Object.fromEntries(keys.map((k) => [k, 1]));
  const report = (phase) => {
    const t = keys.reduce((a, k) => a + tot[k], 0);
    const g = keys.reduce((a, k) => a + got[k], 0);
    onProgress(Math.min(0.92, (g / t) * 0.92), phase);
  };
  const buffers = await Promise.all(keys.map((k) => fetchWithProgress(`${BASE}/${MODELS[k].file}`, (g, t) => { got[k] = g; tot[k] = t; report('Loading models'); })));
  onProgress(0.94, 'Starting runtime');
  const fileset = await FilesetResolver.forVisionTasks(`${BASE}/wasm`);
  const [seg, pose, obj] = await Promise.all([
    make(ImageSegmenter, fileset, buffers[0], { outputConfidenceMasks: true, outputCategoryMask: false }),
    make(PoseLandmarker, fileset, buffers[1], { numPoses: 2, minPoseDetectionConfidence: 0.5, minTrackingConfidence: 0.5 }),
    make(ObjectDetector, fileset, buffers[2], { scoreThreshold: 0.45, maxResults: 8 }),
  ]);
  onProgress(1, 'Ready');
  return { seg, pose, obj, connections: PoseLandmarker.POSE_CONNECTIONS };
}
