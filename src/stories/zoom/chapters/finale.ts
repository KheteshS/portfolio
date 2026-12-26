/**
 * Finale (#finale): the opening replayed backwards, ending on an "Email me"
 * button and the contact links.
 */
import gsap from "gsap";
import { all, byId } from "../../../shared/dom";
import { clamp } from "../math";
import { createNest, magnification, SKINS } from "../nest";
import { setCaption, show } from "../scene";
import type { Chapter, Shot } from "../shot";
import { FINALE_FROM } from "../timeline";

/** Copies the opening's outer levels into the finale, relabelled for the button's new job. */
export const buildFinale = () => {
  const finale = byId("finale");
  const links = finale.querySelector(".links");
  all("#zoom .level")
    .slice(1)
    .forEach((level) => {
      const copy = level.cloneNode(true) as HTMLElement;
      all("[id]", copy).forEach((el) => el.removeAttribute("id"));
      all(".mini", copy).forEach((el) => (el.textContent = "Email me"));
      all(".me", copy).forEach((el) => (el.textContent = "one hopeful developer"));
      finale.insertBefore(copy, links);
    });
};

export const createFinale = (): Chapter => {
  const scene = byId("finale");
  const links = scene.querySelector<HTMLElement>(".links")!;
  const nest = createNest(scene);

  return {
    measure: nest.measure,
    render(t: number, shot: Shot) {
      const on = t >= FINALE_FROM;
      show(scene, on);
      if (!on) return;

      // Level position runs from the universe (4) back to the single button (0).
      const p = 4 * (1 - clamp((t - 31.4) / 3.1));
      const { i, t: k } = nest.render(p);
      shot.background = gsap.utils.interpolate(SKINS[i][0], SKINS[i + 1][0], k);
      if (t > 31.1) {
        shot.ink = SKINS[k > 0.5 ? i + 1 : i][1];
        shot.readout = p < 0.05 ? "Zoom 1×" : `Zoom in ${magnification(p)}×`;
      }
      shot.stars.alpha = i === 3 ? k : 0;
      shot.stars.zoom = -p;
      setCaption(scene, t < 31.2 ? -1 : p < 0.5 ? 1 : 0);
      links.style.visibility = p < 0.12 ? "visible" : "hidden";
    },
  };
};
