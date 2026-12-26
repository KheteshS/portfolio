/**
 * What the test agent can do to the mock app in #night: glide across it, move its
 * Submit button and click it (#submit, #actions, #ripple).
 */
import gsap from "gsap";
import { byId } from "../../shared/dom";
import { reducedMotion } from "../../shared/motion";

/** Matches `.submit` in styles/night.css. */
const BUTTON_WIDTH = 150;

/** Flies the robot or its bubble to a position inside #night. */
export const glide = (element: Element, x: number, y: number) =>
  gsap.to(element, { x, y, duration: reducedMotion ? 0 : 0.8, ease: "back.inOut(1.2)", overwrite: "auto" });

/** Shows the agent clicking Submit, wherever the button currently is. */
export const agentClick = () => {
  const button = byId("submit");
  // Centre the 60px ripple on the button.
  gsap.set("#ripple", {
    x: button.offsetLeft + Number(gsap.getProperty(button, "x")) + 45,
    y: button.offsetTop + Number(gsap.getProperty(button, "y")) - 5,
  });
  if (reducedMotion) return;
  gsap.fromTo("#ripple", { scale: 0.3, opacity: 1 }, { scale: 2, opacity: 0, duration: 0.7, delay: 0.75, repeat: 1 });
  gsap.fromTo(button, { scale: 1 }, { scale: 0.9, duration: 0.12, delay: 0.75, yoyo: true, repeat: 3 });
};

/** `moved` pushes Submit to the far side, as a redesign would; otherwise it goes home. */
export const moveButton = (moved: boolean) =>
  gsap.to("#submit", {
    x: moved ? byId("actions").clientWidth - BUTTON_WIDTH : 0,
    y: 0,
    rotation: moved ? 4 : 0,
    duration: reducedMotion ? 0 : 0.5,
    ease: "elastic.out(1,0.6)",
  });
