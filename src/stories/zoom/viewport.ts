/**
 * Size of the stage, re-read on every layout. Chapters read it; only
 * measureViewport writes it.
 */
export const viewport = {
  width: 0,
  height: 0,
  /** How far below centre the nested levels sit, leaving room for captions. */
  offset: 0,
  narrow: false,
};

export const measureViewport = (stage: HTMLElement) => {
  viewport.width = stage.clientWidth;
  viewport.height = stage.clientHeight;
  viewport.narrow = viewport.width <= 800;
  viewport.offset = viewport.height * 0.11;
};

/** Sizes a full-stage canvas to the viewport, sharp on high-density screens (capped at 2×). */
export const fitCanvas = (canvas: HTMLCanvasElement) => {
  const ratio = Math.min(devicePixelRatio || 1, 2);
  canvas.width = viewport.width * ratio;
  canvas.height = viewport.height * ratio;
  canvas.getContext("2d")!.setTransform(ratio, 0, 0, ratio, 0, 0);
};
