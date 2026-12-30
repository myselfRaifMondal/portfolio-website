import { splitPack } from './frames';

// Rendered in Blender: 200 frames at positions 0-99.5, plus 4K stills of the resting poses.
export const GODS = '/gods/v1';
const PACKS = 6;
const LAST = 99;
const STEP = 13; // positions between one god and the next
const TOOL = 78; // from here to LAST, Zeus is pulled apart by the volatility slider
const STILLS = [0, 13, 26, 39, 52, 65, 85.5, 99];
const NARROW = 900;

type Tone = number[]; // background rgb, then ink rgb
const LIGHT: Tone = [231, 232, 233, 16, 16, 16];
const BLACK: Tone = [13, 13, 13, 243, 243, 243];
const RED: Tone = [242, 68, 29, 16, 16, 16];
const GROUND = [LIGHT, LIGHT, LIGHT, BLACK, LIGHT, RED, LIGHT];

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Draws the gods on a canvas and moves them with the scroll. Everything is written straight to the DOM,
 * so scrolling never re-renders React. `volatility` returns the slider's value from 0 to 1.
 */
export function mountStage(canvas: HTMLCanvasElement, ground: HTMLElement, steps: HTMLElement[], volatility: () => number) {
  const cx = canvas.getContext('2d');
  const holder = canvas.parentElement;
  if (!cx || !holder) return { nudge() {}, destroy() {} };

  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const abort = new AbortController();
  const { signal } = abort;
  let W = 0;
  let H = 0;
  let D = 1;
  let at = 0;
  let tone: Tone | null = null;
  let raf = 0;
  let last = 0;
  let moved = 0;
  let shown = '';

  const wake = () => {
    if (!raf && !signal.aborted) raf = requestAnimationFrame(frame);
  };

  // Frames stay compressed; only those around the current position are decoded, so a phone never holds them all.
  const files = new Map<number, Blob>();
  const decoded = new Map<number, ImageBitmap>();
  const busy = new Set<number>();

  async function load() {
    try {
      const first = await fetch(`${GODS}/first.webp`, { signal });
      if (first.ok) files.set(0, await first.blob());
      wake();
    } catch {}
    const size = innerWidth < 700 ? 'm' : 'd';
    // Packs run coarse to fine, so the whole story can move before the last ones arrive.
    for (let p = 0; p < PACKS && !signal.aborted; p++) {
      try {
        const r = await fetch(`${GODS}/${size}${p}.bin`, { signal });
        if (!r.ok) continue;
        for (const [k, webp] of splitPack(await r.arrayBuffer())) files.set(k, webp);
        shown = '';
        wake();
      } catch {} // a missing pack only means coarser motion
    }
  }

  function nearest(c: number) {
    let n = -1;
    for (const k of files.keys()) if (n < 0 || Math.abs(k - c) < Math.abs(n - c)) n = k;
    return n;
  }

  function decode() {
    if (signal.aborted) return;
    const near = [...files.keys()].filter((k) => Math.abs(k - at) < 6).sort((a, b) => Math.abs(a - at) - Math.abs(b - at));
    if (!near.length && files.size) near.push(nearest(at));
    for (const k of near) {
      if (decoded.has(k) || busy.has(k) || busy.size >= 4) continue;
      busy.add(k);
      createImageBitmap(files.get(k)!)
        .then((b) => {
          if (signal.aborted) return b.close();
          decoded.set(k, b);
          shown = '';
        })
        .catch(() => files.delete(k))
        .finally(() => {
          busy.delete(k);
          wake();
          decode();
        });
    }
    if (decoded.size > 4)
      for (const [k, b] of decoded)
        if (Math.abs(k - at) > 8) {
          b.close();
          decoded.delete(k);
        }
  }

  /** The decoded frames either side of a position, and how far between them it lies. */
  function pair(c: number): [number, number, number] | null {
    let a = -1;
    let b = -1;
    for (const k of decoded.keys()) {
      if (k <= c && k > a) a = k;
      if (k >= c && (b < 0 || k < b)) b = k;
    }
    if (a < 0) a = b;
    if (b < 0) b = a;
    return a < 0 ? null : [a, b, b > a ? (c - a) / (b - a) : 0];
  }

  // A 4K still is fetched when a god comes to rest, then faded in over the moving frame.
  const still = { k: -1, image: null as ImageBitmap | null, since: 0 };
  function stillOpacity(k: number) {
    if (!STILLS.includes(k)) return 0;
    if (still.k !== k) {
      still.k = k;
      still.image?.close();
      still.image = null;
      fetch(`${GODS}/still/${k * 2}.webp`, { signal })
        .then((r) => (r.ok ? r.blob() : Promise.reject()))
        .then((b) => createImageBitmap(b))
        .then((b) => {
          if (still.k !== k || signal.aborted) return b.close();
          still.image = b;
          still.since = 0;
          wake();
        })
        .catch(() => {});
      return 0;
    }
    if (!still.image) return 0;
    still.since ||= performance.now();
    const o = Math.min(1, (performance.now() - still.since) / 320);
    if (o < 1) wake();
    return o;
  }

  function goal() {
    // On narrow screens the words sit at the foot of a step, so a god settles as they arrive.
    const m = steps.map((e) => {
      const r = e.getBoundingClientRect();
      return W < NARROW ? r.bottom - innerHeight : (r.top + r.bottom - innerHeight) / 2;
    });
    let i = 0;
    while (i < m.length - 2 && m[i + 1] < 0) i++;
    const k = clamp(-m[i] / (m[i + 1] - m[i]));
    let position = (i + clamp((k - 0.12) / 0.76)) * STEP;
    if (i === steps.length - 2 && k > 0.86) position = TOOL + volatility() * (LAST - TOOL) * clamp((k - 0.86) / 0.1);
    return { position, tone: GROUND[k < 0.5 ? i : i + 1] };
  }

  function draw([a, b, k]: [number, number, number], sharp: number) {
    const c = cx!;
    const small = W < NARROW;
    const herakles = Math.max(0, 1 - Math.abs(at - 39) / 12); // framed a little smaller than the rest
    const s = (small ? Math.min(W * 1.24, H * 0.66) : Math.min(H * (1.13 - 0.17 * herakles), W * 0.78)) * D;
    const x = small ? (W * D - s) / 2 : Math.max(W * D * 0.685 - s / 2, W * D - s);
    const y = small ? H * D * 0.035 : H * D - s * 0.985;
    c.clearRect(0, 0, canvas.width, canvas.height);
    c.imageSmoothingQuality = 'high';
    // Added together, the two weights make one true in-between with no see-through edges.
    c.globalCompositeOperation = 'lighter';
    for (const [n, o] of [[a, 1 - k], [b, k]]) {
      if (!o) continue;
      c.globalAlpha = o;
      c.drawImage(decoded.get(n)!, x, y, s, s);
    }
    if (sharp && still.image) {
      c.globalCompositeOperation = 'destination-out';
      c.globalAlpha = sharp;
      c.fillStyle = '#000';
      c.fillRect(0, 0, canvas.width, canvas.height);
      c.globalCompositeOperation = 'lighter';
      c.drawImage(still.image, x, y, s, s);
    }
    c.globalAlpha = 1;
    if (small) {
      const fade = c.createLinearGradient(0, y + s * 0.62, 0, y + s * 0.94);
      fade.addColorStop(0, 'rgba(0,0,0,0)');
      fade.addColorStop(1, '#000');
      c.globalCompositeOperation = 'destination-out';
      c.fillStyle = fade;
      c.fillRect(0, y + s * 0.62, canvas.width, canvas.height);
    }
    c.globalCompositeOperation = 'source-over';
  }

  function frame(ms: number) {
    raf = 0;
    const dt = Math.min(120, ms - last || 16);
    last = ms;
    const g = goal();
    // At rest, settle on a rendered frame so nothing is left half blended.
    const resting = performance.now() - moved > 110;
    if (resting) {
      const n = nearest(g.position);
      if (n >= 0 && Math.abs(n - g.position) < 3) g.position = n;
    }
    const ease = (tau: number) => (calm.matches ? 1 : 1 - Math.exp(-dt / tau));
    at += (g.position - at) * ease(130);
    if (Math.abs(g.position - at) < 0.004) at = g.position;
    const settled = resting && at === g.position;

    const from = tone ?? g.tone;
    tone = from.map((v, i) => (i > 2 ? g.tone[i] : v + (g.tone[i] - v) * ease(95)));
    const css = tone.map(Math.round);
    ground.style.setProperty('--bg', `rgb(${css.slice(0, 3)})`);
    ground.style.setProperty('--fg', `rgb(${css.slice(3)})`);

    decode();
    if (!settled) still.since = 0;
    const q = pair(at);
    const sharp = settled ? stillOpacity(at) : 0;
    const key = q ? `${q[0]},${q[1]},${q[2].toFixed(2)},${sharp}` : '';
    if (q && key !== shown) {
      shown = key;
      draw(q, sharp);
    }
    if (!settled || tone.some((v, i) => Math.abs(v - g.tone[i]) > 0.6)) wake();
  }

  const nudge = () => {
    moved = performance.now();
    wake();
  };
  const size = new ResizeObserver(() => {
    W = holder.clientWidth;
    H = holder.clientHeight;
    D = Math.min(devicePixelRatio || 1, 3);
    canvas.width = W * D;
    canvas.height = H * D;
    shown = '';
    wake();
  });
  size.observe(holder);
  addEventListener('scroll', nudge, { passive: true, signal });
  load();

  return {
    nudge,
    destroy() {
      abort.abort();
      cancelAnimationFrame(raf);
      size.disconnect();
      decoded.forEach((b) => b.close());
      still.image?.close();
    },
  };
}
