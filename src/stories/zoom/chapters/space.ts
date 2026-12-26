/**
 * Universe (#space): the camera flies from the developer (#sun) out to an
 * overview, then lands on each project planet in #world and returns to him.
 */
import { all, byId } from "../../../shared/dom";
import { content } from "../../../content/portfolio";
import { flight, type View } from "../flight";
import { clamp, ease } from "../math";
import { MIST, SPACE as SPACE_COLOUR, SUN } from "../palette";
import { place, setCaption, show } from "../scene";
import type { Chapter, Shot } from "../shot";
import { OPENING_END, SPACE } from "../timeline";
import { viewport } from "../viewport";

const PLANET_SIZE = 460;
const SUN_SIZE = 150;
const COMMIT_RINGS = 3;

type ViewName = "start" | "over" | "tlx" | "repo" | "auto" | "sun";

/** Camera legs: [start time, end time, from view, to view]. */
const ROUTE: [number, number, ViewName, ViewName][] = [
  [5, 6, "start", "over"],
  [6.2, 7.2, "over", "tlx"],
  [8.7, 9.8, "tlx", "repo"],
  [11.3, 12.4, "repo", "auto"],
  [13.9, 15.1, "auto", "sun"],
];

/** Rings the TLX planet (#ring) with one dot per commit, his in yellow. */
export const buildUniverse = () => {
  const { mine, total } = content.projects.tlx.commits;
  const perRing = Math.ceil(total / COMMIT_RINGS);
  byId("ring").insertAdjacentHTML(
    "afterbegin",
    Array.from({ length: total }, (_, i) => {
      const angle = ((i % perRing) / perRing) * Math.PI * 2;
      const radius = 58 + Math.floor(i / perRing) * 4;
      const x = (50 + Math.cos(angle) * radius).toFixed(1);
      const y = (50 + Math.sin(angle) * radius).toFixed(1);
      return `<circle cx="${x}" cy="${y}" r="1" fill="${i < mine ? SUN : "#2b6b70"}"/>`;
    }).join(""),
  );
};

export const createSpace = (openingTail: HTMLElement): Chapter => {
  const scene = byId("space");
  const world = byId("world");
  const sun = byId("sun");
  const globes = all(".globe", world);
  const labels = all(".label", world);
  const orbits = all<SVGCircleElement>("#orbits circle");
  let planets: [number, number][] = [];
  let views: Record<ViewName, View>;

  const measure = () => {
    const { width, height, offset, narrow } = viewport;
    planets = narrow ? [[-200, -720], [330, -40], [-190, 690]] : [[-880, -230], [920, -250], [120, 640]];
    const xs = planets.map((p) => p[0]);
    const ys = planets.map((p) => p[1]);
    const margin = PLANET_SIZE * 0.7;
    const box = {
      x0: Math.min(...xs, 0) - margin,
      x1: Math.max(...xs, 0) + margin,
      y0: Math.min(...ys, 0) - margin,
      y1: Math.max(...ys, 0) + PLANET_SIZE * 0.75,
    };
    // The overview fits everything between the caption and the chapter bar.
    const top = narrow ? 265 : 285;
    const bottom = narrow ? 96 : 64;
    const k = Math.min((width * 0.96) / (box.x1 - box.x0), (height - top - bottom) / (box.y1 - box.y0));
    /** Visible width at which a disc of `size` just covers the whole screen. */
    const cover = (size: number) => width / ((Math.hypot(width, height) * 1.08) / size);
    views = {
      start: [0, -offset, width],
      over: [(box.x0 + box.x1) / 2, (box.y0 + box.y1) / 2 - (top - bottom) / 2 / k, width / k],
      tlx: [...planets[0], cover(PLANET_SIZE)],
      repo: [...planets[1], cover(PLANET_SIZE)],
      auto: [...planets[2], cover(PLANET_SIZE)],
      sun: [0, 0, cover(SUN_SIZE)],
    };
  };

  /** Camera centre and scale at time `t`. */
  const cameraAt = (t: number) => {
    let view = views.start;
    for (const [a, b, from, to] of ROUTE) {
      if (t <= a) break;
      view = t >= b ? views[to] : flight(views[from], views[to])(ease((t - a) / (b - a)));
    }
    return { cx: view[0], cy: view[1], k: viewport.width / view[2] };
  };

  const renderWorld = (t: number) => {
    const { width, height } = viewport;
    const { cx, cy, k } = cameraAt(t);
    const project = (x: number, y: number) => [width / 2 + (x - cx) * k, height / 2 + (y - cy) * k];
    const [sx, sy] = project(0, 0);
    const sunSize = SUN_SIZE * k;
    place(sun, sx - SUN_SIZE / 2, sy - SUN_SIZE / 2, `scale(${k})`);
    // His name is hidden while too small to read, or too large to fit.
    sun.style.color = sunSize < 110 || sunSize > 280 ? "transparent" : "";

    const closeUp = Math.min(width, height) * 0.6;
    globes.forEach((globe, i) => {
      const [x, y] = project(...planets[i]);
      const size = PLANET_SIZE * k;
      globe.style.width = globe.style.height = `${size}px`;
      place(globe, x - size / 2, y - size / 2);
      // Surface art and label fade as the planet fills the screen.
      (globe.firstElementChild as SVGElement).style.opacity = String(1 - clamp((size - closeUp) / closeUp));
      labels[i].style.opacity = String(1 - clamp((size - 260) / 200));
      place(labels[i], x - labels[i].offsetWidth / 2, y + size * 0.68);
      orbits[i].setAttribute("cx", String(sx));
      orbits[i].setAttribute("cy", String(sy));
      orbits[i].setAttribute("r", String(Math.hypot(...planets[i]) * k));
    });

    // The fourth label, "him", stands in once the sun is too small for its own text.
    const him = labels[globes.length];
    him.style.opacity = String(sunSize < 110 ? 1 : 0);
    place(him, sx - him.offsetWidth / 2, sy + sunSize / 2 + 6);
    return { k, cx };
  };

  return {
    measure,
    render(t: number, shot: Shot) {
      const on = t >= SPACE.from && t < SPACE.to;
      show(scene, on);
      if (!on) return;

      const { k, cx } = renderWorld(t);
      setCaption(scene, t > 5.7 && t < 6.55 ? 0 : -1);
      shot.stars = { alpha: 1, zoom: -4 + Math.log(k) * 1.6, pan: cx * 0.05 };
      if (t < OPENING_END) {
        // Hand over from the opening: its last frame shrinks with the new camera.
        openingTail.style.transform = `scale(${k})`;
        show(openingTail, k > 0.35, clamp((k - 0.35) / 0.65));
        shot.readout = `Zoom out ${Math.round(1000 / Math.max(k, 0.01))}×`;
        shot.background = SPACE_COLOUR;
        shot.ink = MIST;
      }
    },
  };
};
