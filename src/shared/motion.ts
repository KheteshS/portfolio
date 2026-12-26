/** True when the visitor's system asks for less motion. Read once at page load. */
export const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Waits `ms`, or not at all when motion is reduced. */
export const sleep = (ms: number) => new Promise<void>((done) => window.setTimeout(done, reducedMotion ? 0 : ms));
