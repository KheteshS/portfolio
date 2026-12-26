/**
 * The toolbox chapter (#toolbox): as you scroll, the lid (#lid) opens and the skill
 * tags fly out of the box (#box) to hang themselves on the pegboard.
 */
import gsap from "gsap";
import { all, byId } from "../../shared/dom";
import type { Chapter } from "./common";

const centre = (element: Element): [x: number, y: number] => {
  const r = element.getBoundingClientRect();
  return [r.left + r.width / 2, r.top + r.height / 2];
};

export const setupToolbox = (): Chapter => {
  // Hang each tag a little crooked, between -4 and 4 degrees, the same way every visit.
  all(".pegboard li").forEach((tag, i) => tag.style.setProperty("--tilt", `${((i * 7) % 9) - 4}deg`));

  return {
    animate: () => {
      gsap
        .timeline({ scrollTrigger: { trigger: "#toolbox", start: "top 70%", end: "top 0%", scrub: 0.6, invalidateOnRefresh: true } })
        .fromTo("#lid", { y: 0, rotation: 0 }, { y: -22, rotation: -9, svgOrigin: "16 56", duration: 0.2 })
        .from(
          all(".pegboard li"),
          {
            x: (_i: number, tag: Element) => centre(byId("box"))[0] - centre(tag)[0],
            y: (_i: number, tag: Element) => centre(byId("box"))[1] - centre(tag)[1],
            rotation: () => gsap.utils.random(-200, 200),
            scale: 0.2,
            opacity: 0,
            duration: 0.5,
            ease: "power2.out",
            stagger: { amount: 0.6, from: "random" },
          },
          0.15,
        );
    },
  };
};
