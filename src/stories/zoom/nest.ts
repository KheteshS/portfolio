/**
 * The nested zoom shared by the opening and the finale: each `.level` of a scene
 * shrinks into the `.slot` element of the next one. Level 0 is the single button.
 */
import { all } from "../../shared/dom";
import { clamp, ease } from "./math";
import { DEEP, INK, MINT, MIST, SPACE } from "./palette";
import { place, show } from "./scene";
import { viewport } from "./viewport";

/** [background, ink] behind each level. */
export const SKINS: [background: string, ink: string][] = [
  [DEEP, MIST],
  ["#0b3f46", MIST],
  [MIST, INK],
  [MINT, INK],
  [SPACE, MIST],
];

/** Magnification shown in the header for level position `p`. */
export const magnification = (p: number) => Math.round(Math.pow(10, p * 0.75));

interface Slot {
  /** Offset of the slot's centre from the zoom centre, in the next level. */
  x: number;
  y: number;
  /** How many times bigger the previous level's content is than its slot. */
  ratio: number;
}

export const createNest = (scene: HTMLElement) => {
  const levels = all(".level", scene);
  let slots: Slot[] = [];

  return {
    levels,

    measure() {
      const { height, offset } = viewport;
      levels.forEach((level) => {
        level.style.transform = "none";
        level.style.paddingTop = `${offset * 2}px`;
        level.style.transformOrigin = `50% ${height / 2 + offset}px`;
      });
      slots = levels.slice(1).map((level, i) => {
        const slot = level.querySelector(".slot")!.getBoundingClientRect();
        const host = level.getBoundingClientRect();
        const width = levels[i].querySelector<HTMLElement>(".content")!.offsetWidth;
        return {
          x: slot.left + slot.width / 2 - (host.left + host.width / 2),
          y: slot.top + slot.height / 2 - (host.top + height / 2 + offset),
          ratio: width / slot.width,
        };
      });
    },

    /**
     * Draws position `p` (0 = first level, one unit per level).
     * Returns the level being left (`i`) and the eased progress towards the next (`t`).
     */
    render(p: number) {
      const i = Math.min(levels.length - 2, Math.floor(p));
      // Each step holds still for the first and last 18%.
      const t = ease((p - i - 0.18) / 0.64);
      const slot = slots[i];
      // Scale of the outer level: geometric, so the zoom speed feels constant.
      const k = Math.pow(slot.ratio, 1 - t);
      const share = (slot.ratio - k) / (slot.ratio - 1);
      const x = slot.x * share;
      const y = slot.y * share;
      levels.forEach((level, n) => {
        if (n === i) {
          place(level, x, y, `scale(${k / slot.ratio})`);
          show(level, t < 0.9, 1 - clamp((t - 0.55) / 0.35));
        } else if (n === i + 1) {
          place(level, x - k * slot.x, y - k * slot.y, `scale(${k})`);
          show(level, t > 0, clamp(t / 0.45));
        } else show(level, false);
      });
      return { i, t };
    },
  };
};
