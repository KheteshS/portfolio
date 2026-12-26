/** A packet travelling along a row of gates in a diagram SVG, lighting each one. */
import gsap from "gsap";
import { all } from "../../../shared/dom";
import { INK } from "../palette";

/**
 * Looping timeline for `svg`: moves `.packet` to each x in `stops`, darkening the
 * matching `.gates circle`; `colour` is the gates' resting fill.
 */
export const gates = (svg: Element, stops: number[], colour: string, duration: number) => {
  const packet = svg.querySelector(".packet");
  const dots = all<SVGCircleElement>(".gates circle", svg);
  const timeline = gsap.timeline({ repeat: -1, repeatDelay: 0.7, onRepeat: () => void gsap.set(dots, { fill: colour }) });
  stops.forEach((x, i) =>
    timeline
      .to(packet, { attr: { cx: x }, duration: i ? duration : 0, ease: "power2.inOut" })
      .to(dots[i], { fill: INK, duration: 0.15 }),
  );
  return timeline;
};
