/** The star field (#stars) behind everything, which shares the camera's zoom and pan. */
import { byId } from "../../shared/dom";
import { GOLDEN_ANGLE } from "./math";
import { MIST, SUN } from "./palette";
import type { Shot } from "./shot";
import { fitCanvas, viewport } from "./viewport";

/** `angle` and `phase` place a star on its ray; `depth` sets speed, size and brightness. */
const STARS = Array.from({ length: 170 }, (_, i) => ({
  angle: i * GOLDEN_ANGLE,
  phase: (i * 0.618034) % 1,
  depth: 0.35 + (i % 3) * 0.3,
}));

export const createStarfield = () => {
  const canvas = byId<HTMLCanvasElement>("stars");
  const ctx = canvas.getContext("2d")!;

  return {
    measure: () => fitCanvas(canvas),

    draw({ alpha, zoom, pan }: Shot["stars"]) {
      const { width, height } = viewport;
      ctx.clearRect(0, 0, width, height);
      if (alpha <= 0) return;
      const max = Math.hypot(width, height) / 2;
      STARS.forEach(({ angle, phase, depth }) => {
        // Zooming moves each star along a ray from the centre, wrapping around.
        const travel = (((phase - zoom * depth * 0.16) % 1) + 1) % 1;
        const radius = max * Math.pow(travel, 1.4);
        const x = (((width / 2 + Math.cos(angle) * radius - pan * depth) % width) + width) % width;
        ctx.globalAlpha = alpha * Math.min(1, travel * 4) * (0.25 + depth * 0.5);
        ctx.fillStyle = depth > 0.9 ? SUN : MIST;
        ctx.fillRect(x, height / 2 + Math.sin(angle) * radius, depth * 2.6, depth * 2.6);
      });
    },
  };
};
