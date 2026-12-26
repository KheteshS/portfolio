/**
 * Opening (#zoom): the button shrinks into a form, an app, a fleet of apps and
 * finally the developer in his universe.
 */
import gsap from "gsap";
import { byId } from "../../../shared/dom";
import { clamp, GOLDEN_ANGLE } from "../math";
import { createNest, magnification, SKINS } from "../nest";
import { SUN } from "../palette";
import { setCaption, show } from "../scene";
import type { Chapter, Shot } from "../shot";
import { OPENING_END, SPACE } from "../timeline";

const TILES = 12;
const SLOT_TILE = 5;
const UNIVERSE_DOTS = 110;

/** Fills #fleet with app tiles and #universe with a spiral of dots. */
export const buildOpening = () => {
  byId("fleet").innerHTML = Array.from(
    { length: TILES },
    (_, i) =>
      `<div class="tile${i === SLOT_TILE ? " slot" : ""}"><b></b><span><i></i><i style="width:${60 + ((i * 7) % 35)}%"></i><i></i></span></div>`,
  ).join("");

  const dots = Array.from({ length: UNIVERSE_DOTS }, (_, i) => {
    const angle = i * GOLDEN_ANGLE;
    const radius = 17 + Math.sqrt(i / UNIVERSE_DOTS) * 33;
    return `<i style="left:${50 + Math.cos(angle) * radius * 0.96}%;top:${50 + Math.sin(angle) * radius}%;opacity:${0.3 + (i % 5) / 8}"></i>`;
  }).join("");
  // The last, bigger dot is the slot the fleet shrinks into.
  const slot = `<i class="slot" style="left:74%;top:28%;width:18px;height:18px;background:${SUN}"></i>`;
  byId("universe").insertAdjacentHTML("afterbegin", dots + slot);
};

export const createOpening = () => {
  const scene = byId("zoom");
  const hint = byId("hint");
  const nest = createNest(scene);
  const lastLevel = nest.levels[nest.levels.length - 1];
  const me = lastLevel.querySelector<HTMLElement>(".me")!;

  const chapter: Chapter & { tail: HTMLElement } = {
    /** The universe level, which the space chapter keeps shrinking after this one ends. */
    tail: lastLevel,
    measure: nest.measure,
    render(t: number, shot: Shot) {
      const on = t < OPENING_END;
      show(scene, on);
      me.style.visibility = t < SPACE.from ? "" : "hidden";
      if (!on) return;

      const p = Math.min(4, t * 0.8);
      const { i, t: k } = nest.render(p);
      // The developer only appears once he is small enough to read.
      me.style.opacity = String(i === 3 ? clamp((k - 0.65) / 0.25) : 0);
      setCaption(scene, t > 5.2 ? -1 : k > 0.5 ? i + 1 : i);
      hint.style.visibility = t < 0.25 ? "visible" : "hidden";
      shot.background = gsap.utils.interpolate(SKINS[i][0], SKINS[i + 1][0], k);
      shot.ink = SKINS[k > 0.5 ? i + 1 : i][1];
      shot.readout = `Zoom out ${magnification(p)}×`;
      shot.stars.alpha = i === 3 ? k : 0;
      shot.stars.zoom = -p;
    },
  };
  return chapter;
};
