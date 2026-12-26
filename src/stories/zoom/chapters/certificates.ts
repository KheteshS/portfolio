/**
 * Certificates (#certs): `.frame` cards nested inside one another. The camera
 * zooms out through them, then folds the scene into the finale's button.
 */
import { all, byId } from "../../../shared/dom";
import { clamp, ease, lerp } from "../math";
import { INK, MIST } from "../palette";
import { place, show } from "../scene";
import type { Chapter, Shot } from "../shot";
import { CERTIFICATES, FINALE_FROM } from "../timeline";
import { viewport } from "../viewport";

/** Each frame is this much bigger than the one inside it. */
const RATIO = 2.2;

export const createCertificates = (): Chapter => {
  const scene = byId("certs");
  const frames = all(".frame", scene);
  let size = { w: 0, h: 0 };

  const measure = () => {
    size = { w: Math.min(viewport.width * 0.9, 1100), h: Math.min(viewport.height - 150, 660) };
    frames.forEach((frame, i) => {
      frame.style.width = `${size.w}px`;
      frame.style.height = `${size.h}px`;
      frame.style.zIndex = String(frames.length - i);
    });
  };

  /** Draws the frames at time `t`; returns how many frames the camera has zoomed out by. */
  const renderFrames = (t: number) => {
    const u = clamp((t - 27.4) / 3.2);
    // One eased step per frame after the first, with a pause on each.
    const zoom = frames.slice(1).reduce((sum, _, j) => sum + ease((u - (0.16 + j * 0.29)) / 0.18), 0);
    frames.forEach((frame, i) => {
      const s = Math.pow(RATIO, i - zoom);
      place(frame, (viewport.width - size.w * s) / 2, (viewport.height - size.h * s) / 2, `scale(${s})`);
      // A window bigger than the screen keeps its words to itself until the camera can fit them.
      Array.from(frame.children as HTMLCollectionOf<HTMLElement | SVGElement>).forEach(
        (child) => (child.style.opacity = String(1 - clamp((s - 1.02) / 0.25))),
      );
    });
    return zoom;
  };

  return {
    measure,
    render(t: number, shot: Shot) {
      const on = t > CERTIFICATES.from && t < CERTIFICATES.to;
      show(scene, on);
      if (!on) return;

      const zoom = renderFrames(t);
      const { width, height, offset } = viewport;
      const open = ease((t - CERTIFICATES.from) / 0.55);
      const fold = ease((t - FINALE_FROM) / 0.8);
      const full = Math.hypot(width, height);
      // A circle grows from the sky's star, later shrinking to where the finale's button sits.
      const [x, y] = fold ? [width / 2, lerp(height / 2, height / 2 + offset, fold)] : shot.portal;
      const radius = fold ? lerp(full, 75, fold) : open * full;
      scene.style.transformOrigin = `${x}px ${y}px`;
      scene.style.clipPath = open < 1 || fold ? `circle(${radius}px at ${x}px ${y}px)` : "none";
      scene.style.opacity = String(1 - clamp((fold - 0.85) / 0.15));
      // The outermost window floats on the dark sky; the others fill the screen.
      if (t > 27.2 && fold < 0.5) {
        shot.ink = zoom > 2.5 ? MIST : INK;
        shot.readout = `Zoom out ${Math.round(Math.pow(RATIO, zoom))}×`;
      }
    },
  };
};
