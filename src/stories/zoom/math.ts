/** Small numeric helpers for the camera. */

/** Limits `v` to 0…1. */
export const clamp = (v: number) => Math.min(1, Math.max(0, v));

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Cubic ease-in-out; input outside 0…1 is clamped first. */
export const ease = (t: number) => {
  t = clamp(t);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};

/** The golden angle in radians, for evenly scattered spirals. */
export const GOLDEN_ANGLE = 2.39996;
