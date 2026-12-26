/**
 * The robot companion. Copies the drawing in #bot into every `.perch` beside its
 * `data-line`, lets chapters change what it says, and makes it blink, bob and answer pokes.
 */
import gsap from "gsap";
import { all, byId } from "../../shared/dom";
import { reducedMotion } from "../../shared/motion";
import type { Chapter } from "./common";

const GRUMBLES = [
  "Excuse me. I’m working.",
  "Poke me again and I file a bug against you.",
  "I am a professional. Mostly.",
  "One hop. Don’t tell QA.",
  "He only pokes me when production breaks.",
  "Right. You’re going in the regression suite.",
];
const ROBOTS = ".bot, .mini";

/** Changes what the robot says in a chapter (the section with this id). */
export const quip = (chapter: string, text: string) => {
  const bubble = document.querySelector(`#${chapter} .quip`);
  if (!bubble || bubble.textContent === text) return;
  bubble.textContent = text;
  if (!reducedMotion) {
    gsap.fromTo(bubble, { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, transformOrigin: "left center", duration: 0.4, ease: "back.out(2)" });
  }
};

/** Poking works by click, Enter or Space, on the big robot and every small one. */
const listenForPokes = () => {
  let grumbled = 0;
  const poke = (robot: Element) => {
    const bubble = robot.id === "bot" ? byId("bubble") : robot.parentElement?.querySelector(".quip");
    if (bubble) bubble.textContent = GRUMBLES[grumbled++ % GRUMBLES.length];
    if (!reducedMotion) gsap.fromTo(robot, { yPercent: 0 }, { yPercent: -40, duration: 0.2, yoyo: true, repeat: 1, ease: "power2.out" });
  };
  document.addEventListener("click", (event) => {
    const robot = (event.target as Element).closest(ROBOTS);
    if (robot) poke(robot);
  });
  document.addEventListener("keydown", (event) => {
    const { target, key } = event;
    if ((key !== "Enter" && key !== " ") || !(target instanceof Element) || !target.matches(ROBOTS)) return;
    event.preventDefault();
    poke(target);
  });
};

/** Run this before anything that calls `quip`: it creates the speech bubbles. */
export const setupRobots = (): Chapter => {
  const drawing = byId("bot").innerHTML;
  for (const perch of all(".perch")) {
    perch.innerHTML = `<svg class="mini" viewBox="0 0 100 110" role="button" tabindex="0" aria-label="Poke the robot">${drawing}</svg><p class="quip">${perch.dataset.line}</p>`;
  }
  if (!reducedMotion) {
    gsap.to("#bot .eyes, .mini .eyes", { scaleY: 0.1, transformOrigin: "50% 50%", duration: 0.09, yoyo: true, repeat: -1, repeatDelay: 2.4 });
  }
  listenForPokes();

  return {
    animate: () => {
      const bob = { duration: 1.3, yoyo: true, repeat: -1, ease: "sine.inOut" };
      gsap.to("#bot", { rotation: 5, ...bob });
      gsap.to(".mini", { y: -7, ...bob });
      // Small robots slide in from alternating sides.
      all(".chapter .mini").forEach((mini, i) =>
        gsap.from(mini, {
          x: i % 2 ? 260 : -260,
          rotation: i % 2 ? 50 : -50,
          duration: 1,
          ease: "back.out(1.3)",
          scrollTrigger: { trigger: mini.parentElement, start: "top 92%" },
        }),
      );
    },
  };
};
