/**
 * Years (#years): the journey rewound along a ruler. Each `.stop` carries
 * `data-m` (months since January 2018, the ruler position), `data-span` (months
 * visible) and `data-as` (what the avatar button says there).
 */
import gsap from "gsap";
import { all, byId } from "../../../shared/dom";
import { clamp, ease, lerp } from "../math";
import { INK } from "../palette";
import { createRuler, monthName } from "../ruler";
import { place, show } from "../scene";
import type { Chapter, Shot } from "../shot";
import { TILT, YEARS } from "../timeline";
import { viewport } from "../viewport";

/** The stops play over REWIND_LENGTH units starting here. */
const REWIND_FROM = 15.1;
const REWIND_LENGTH = 6;

export const createYears = (): Chapter => {
  const scene = byId("years");
  const stops = all(".stop", scene);
  const avatar = byId("avatar");
  const ruler = createRuler(byId<HTMLCanvasElement>("ruler"));
  gsap.set(avatar, { xPercent: -50 });

  /** Slides the stops and ruler to time `t`; returns the month under the avatar. */
  const rewind = (t: number) => {
    const last = stops.length - 1;
    // The extra 0.6 lets the camera rest on the final stop.
    const u = clamp((t - REWIND_FROM) / REWIND_LENGTH) * (last + 0.6);
    const i = Math.min(last, Math.floor(u));
    // Each stop holds for 55% of its step, then eases to the next.
    const f = i === last ? 0 : ease((u - i - 0.55) / 0.45);
    const position = i + f;
    const a = stops[i].dataset;
    const b = stops[Math.min(last, i + 1)].dataset;
    const centre = lerp(Number(a.m), Number(b.m), f);
    const span = Number(a.span) * Math.pow(Number(b.span) / Number(a.span), f) * (viewport.narrow ? 0.7 : 1);
    ruler.draw(centre, span);

    stops.forEach((stop, n) => {
      const distance = position - n;
      show(stop, Math.abs(distance) < 0.98, 1 - clamp((Math.abs(distance) - 0.2) / 0.4));
      place(stop, distance * viewport.width, 0);
    });

    const label = stops[Math.round(position)].dataset.as ?? "";
    if (avatar.textContent !== label) {
      avatar.textContent = label;
      gsap.fromTo(avatar, { scale: 1.5 }, { scale: 1, duration: 0.5, ease: "back.out(3)" });
    }
    const month = Math.round(centre);
    return `${monthName(month % 12)} ${2018 + Math.floor(month / 12)}`;
  };

  return {
    measure() {
      ruler.measure();
      avatar.style.top = `${ruler.top() - 82}px`;
    },
    render(t: number, shot: Shot) {
      const on = t > YEARS.from && t < YEARS.to;
      show(scene, on, clamp((t - YEARS.from) / 0.2));
      if (!on) return;

      const date = rewind(t);
      const tilt = ease((t - TILT.from) / TILT.length);
      scene.style.transform = `translateY(${tilt * viewport.height}px)`;
      if (t >= 15.05 && tilt < 0.08) {
        shot.ink = INK;
        shot.readout = `Rewinding: ${date}`;
      }
    },
  };
};
