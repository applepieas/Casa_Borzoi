/**
 * The torn/liquid top edge, as one source of truth.
 *
 * The settled shape (amplitude 0) is the original hand-drawn tear, transcribed
 * here as its anchors and control points. The intro animation perturbs the same
 * points, so as its amplitude decays to 0 the path converges on *exactly* the
 * static edge — the handoff from the animated cover to the real section has
 * nothing to line up by eye.
 *
 * Geometry is authored in a 1200x34 viewBox and stretched with
 * preserveAspectRatio="none", so both users must render it at the same height.
 */

export const WAVE_WIDTH = 1200;
export const WAVE_HEIGHT = 34;

const START = { x: 0, y: 12 };

/** First segment is a full cubic; the rest are smooth curves reflecting it. */
const FIRST = { c1: { x: 40, y: 2 }, c2: { x: 78, y: 24 }, to: { x: 120, y: 14 } };

const SMOOTH = [
  { c2: { x: 196, y: 0 }, to: { x: 240, y: 12 } },
  { c2: { x: 316, y: 30 }, to: { x: 362, y: 16 } },
  { c2: { x: 438, y: 2 }, to: { x: 486, y: 14 } },
  { c2: { x: 560, y: 28 }, to: { x: 610, y: 15 } },
  { c2: { x: 686, y: 1 }, to: { x: 734, y: 13 } },
  { c2: { x: 810, y: 27 }, to: { x: 858, y: 14 } },
  { c2: { x: 934, y: 2 }, to: { x: 982, y: 15 } },
  { c2: { x: 1058, y: 29 }, to: { x: 1106, y: 14 } },
  { c2: { x: 1168, y: 4 }, to: { x: 1200, y: 13 } },
];

// Two harmonics rather than one: a single sine reads as a mechanical ripple,
// the pair reads as liquid. Both vanish at amplitude 0.
const K1 = (Math.PI * 2 * 2.5) / WAVE_WIDTH;
const K2 = K1 * 2.1;

function n(v: number) {
  return String(Math.round(v * 100) / 100);
}

function offset(x: number, amp: number, phase: number) {
  if (amp === 0) return 0;
  return amp * Math.sin(phase + x * K1) + amp * 0.45 * Math.sin(phase * 1.7 + x * K2);
}

/**
 * @param amp   Vertical displacement in viewBox units. 0 = the settled edge.
 * @param phase Travels the wave sideways; animate it for continuous motion.
 */
export function buildWavePath(amp = 0, phase = 0): string {
  const y = (p: { x: number; y: number }) => n(p.y + offset(p.x, amp, phase));

  let d = `M${n(START.x)} ${y(START)}`;
  d += ` C ${n(FIRST.c1.x)} ${y(FIRST.c1)}, ${n(FIRST.c2.x)} ${y(FIRST.c2)}, ${n(FIRST.to.x)} ${y(FIRST.to)}`;
  for (const s of SMOOTH) {
    d += ` S ${n(s.c2.x)} ${y(s.c2)}, ${n(s.to.x)} ${y(s.to)}`;
  }
  // Close the shape down the sides so the fill covers everything below the edge.
  d += ` L ${WAVE_WIDTH} ${WAVE_HEIGHT} L 0 ${WAVE_HEIGHT} Z`;
  return d;
}

/** The settled edge, precomputed. */
export const SETTLED_WAVE = buildWavePath(0, 0);
