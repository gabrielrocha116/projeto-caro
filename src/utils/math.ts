export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t;
}

export function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number,
): number {
  const t = clamp((value - inMin) / (inMax - inMin), 0, 1);
  return lerp(outMin, outMax, t);
}

/**
 * Frame-rate independent damping — exponential decay towards a target.
 * Prefer this over raw `lerp(a, b, 0.1)` inside `useFrame`, whose result
 * would otherwise depend on the device's frame rate.
 *
 * @param lambda higher = snappier, lower = lazier follow.
 */
export function damp(
  current: number,
  target: number,
  lambda: number,
  deltaTime: number,
): number {
  return lerp(current, target, 1 - Math.exp(-lambda * deltaTime));
}

/** Ease-out-expo — matches the `EASE.cinematic` bezier closely enough for scalar tweening. */
export function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

/**
 * Mulberry32 — a tiny seeded PRNG.
 *
 * Used instead of `Math.random()` anywhere data is generated inside
 * `useMemo`/render (e.g. particle field positions): React's purity rules
 * flag `Math.random()` there because its result isn't reproducible if the
 * render is retried, whereas `createSeededRandom(seed)` always produces
 * the same sequence for the same seed — genuinely pure from React's point
 * of view, and a nice side effect is the particle field looks identical
 * on every reload rather than reshuffling.
 */
export function createSeededRandom(seed: number): () => number {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
