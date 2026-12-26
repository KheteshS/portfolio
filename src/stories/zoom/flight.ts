/**
 * Smooth zoom-and-pan between two views, after van Wijk and Nuij,
 * "Smooth and efficient zooming and panning" (2003): the camera pulls back
 * while travelling, so the apparent speed stays comfortable.
 */

/** A camera view: centre point and visible width, in world units. */
export type View = [x: number, y: number, width: number];

/** Returns the view at fraction `t` of the way from one view to another. */
export const flight = ([x0, y0, w0]: View, [x1, y1, w1]: View) => {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const d = Math.hypot(dx, dy);
  const rho = Math.SQRT2; // how much it favours zooming over panning
  // No distance to travel: a plain geometric zoom.
  if (d < 1e-3) return (t: number): View => [x1, y1, w0 * Math.pow(w1 / w0, t)];
  const a = -Math.asinh((w1 * w1 - w0 * w0 + 4 * d * d) / (4 * w0 * d));
  const b = -Math.asinh((w1 * w1 - w0 * w0 - 4 * d * d) / (4 * w1 * d));
  const length = (b - a) / rho;
  return (t: number): View => {
    const s = rho * t * length + a;
    const u = (w0 / (2 * d)) * (Math.cosh(a) * Math.tanh(s) - Math.sinh(a));
    return [x0 + u * dx, y0 + u * dy, (w0 * Math.cosh(a)) / Math.cosh(s)];
  };
};
