/**
 * Skills (#skills): the camera visits four constellations, pulls back to see
 * them all, then dives into one star, which opens onto the certificates.
 */
import { all, byId } from "../../../shared/dom";
import { createConstellations } from "../constellations";
import { flight, type View } from "../flight";
import { clamp, ease } from "../math";
import { MIST } from "../palette";
import { place, setCaption, show } from "../scene";
import type { Chapter, Shot } from "../shot";
import { SKY, TILT } from "../timeline";
import { viewport } from "../viewport";

/** The star the camera dives into: [constellation, star]. */
const DIVE_TARGET = [3, 4] as const;

/** Lower-cases the first letter of the skills listed in a constellation's `data-lowercase`. */
export const labelStars = () =>
  all(".constellation[data-lowercase]").forEach((el) => {
    const stars = all("li", el);
    el.dataset.lowercase!.split(" ").forEach((i) => {
      const label = stars[Number(i)];
      const text = label.textContent ?? "";
      label.textContent = text.charAt(0).toLowerCase() + text.slice(1);
    });
  });

export const createSky = (): Chapter => {
  const scene = byId("skills");
  const sets = createConstellations();
  // The star field shows through, behind the constellations.
  scene.style.background = "transparent";

  /** Size of one constellation and its vertical offset from screen centre. */
  let box = { w: 0, h: 0, y: 0 };
  let origins: [number, number][] = [];
  let views: View[] = [];

  const starAt = (set: number, star: number): [number, number] => {
    const [x, y] = sets[set].stars[star].at;
    return [origins[set][0] + (x / 100 - 0.5) * box.w, origins[set][1] + (y / 100 - 0.5) * box.h];
  };

  const measure = () => {
    const { width, height, narrow } = viewport;
    const top = narrow ? 215 : 240;
    const bottom = 96;
    const h = height - top - bottom;
    box = { w: narrow ? width * 0.74 : Math.min(width * 0.55, 720), h, y: top + h / 2 - height / 2 };
    // Clockwise from top left.
    origins = [
      [0, 0],
      [box.w * 1.5, -box.h * 0.1],
      [box.w * 1.55, box.h * 1.35],
      [box.w * 0.05, box.h * 1.25],
    ];
    const k = Math.min((width * 0.92) / (box.w * 2.6), box.h / (box.h * (narrow ? 3 : 2.7)));
    views = origins.map(([x, y]) => [x, y - box.y, width]);
    // Final view: all four at once.
    views.push([box.w * 0.775, box.h * 0.66 - box.y / k, width / k]);
  };

  /** Draws the sky at time `t`; returns the camera and where the dive star is on screen. */
  const renderSky = (t: number) => {
    const { width, height } = viewport;
    const u = clamp((t - 21.8) / 4.6) * 4.6;
    const i = Math.min(4, Math.floor(u));
    // Rest on each view for 60% of its unit, then fly to the next.
    const f = i < 4 ? ease((u - i - 0.6) / 0.4) : 0;
    let view = f ? flight(views[i], views[i + 1])(f) : views[i];
    const dive = ease((t - 26.6) / 0.8);
    if (dive) view = flight(view, [...starAt(...DIVE_TARGET), width / 9])(dive);

    const [cx, cy, visible] = view;
    const k = width / visible;
    // The sky slides down into place as the camera tilts up.
    const lift = (1 - ease((t - TILT.from) / TILT.length)) * -height * 0.35;
    const toScreen = (x: number, y: number): [number, number] => [width / 2 + (x - cx) * k, height / 2 + (y - cy) * k + lift];
    const overview = clamp((0.85 - k) / 0.25);
    const current = Math.min(4, i + (f > 0.5 ? 1 : 0));

    sets.forEach((set, n) => {
      const points = set.stars.map((_, s) => toScreen(...starAt(n, s)));
      const drawn = clamp((t - (21.5 + n)) / 0.6);
      const near = 1 - clamp(Math.hypot((origins[n][0] - cx) / box.w, (origins[n][1] - (cy + box.y)) / box.h) * 2.2 - 0.3);
      // Neighbours only show once the camera pulls back, so they never poke into a close-up.
      const shown = Math.max(near, clamp((1 - k) / 0.15), dive);

      set.lines.forEach(({ path, through }) => {
        path.setAttribute("d", "M" + through.map((s) => points[s].join(",")).join("L"));
        path.style.strokeDashoffset = String(1 - drawn);
        path.style.opacity = String(drawn ? 0.65 * shown : 0);
      });
      set.stars.forEach(({ label, dot }, s) => {
        const [x, y] = points[s];
        const labelWidth = label.offsetWidth;
        dot.setAttribute("cx", String(x));
        dot.setAttribute("cy", String(y));
        dot.setAttribute("r", String(Math.max(3, 8 * Math.min(k, 1.2))));
        dot.style.opacity = String(shown);
        label.style.opacity = String(dive ? 0 : near * (1 - overview));
        place(label, Math.min(width - labelWidth - 6, Math.max(6, x - labelWidth / 2)), y + 10);
      });

      // Constellation names take over from star labels in the overview.
      const [nameX, nameY] = toScreen(origins[n][0], origins[n][1] + box.h / 2);
      set.name.style.opacity = String(dive ? 0 : overview);
      set.name.style.color = set.colour;
      place(set.name, Math.min(width - set.name.offsetWidth - 6, Math.max(6, nameX - set.name.offsetWidth / 2)), nameY + 12);
    });

    setCaption(scene, t < 21.95 || dive > 0.25 ? -1 : current);
    return { cx, k, portal: toScreen(...starAt(...DIVE_TARGET)) };
  };

  return {
    measure,
    render(t: number, shot: Shot) {
      const on = t > SKY.from && t < SKY.to;
      show(scene, on);
      if (!on) return;

      const { cx, k, portal } = renderSky(t);
      shot.portal = portal;
      if (t > 21.25) {
        shot.ink = MIST;
        shot.readout = "Looking up";
      }
      shot.stars = { alpha: 0.8 * (1 - ease((t - 26.9) / 0.5)), zoom: Math.log(k) * 2, pan: cx * 0.12 };
    },
  };
};
