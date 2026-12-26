/**
 * Hide-the-button: a playable version of self-healing. Drag #submit anywhere inside
 * #app (or press it with the keyboard to hide it at random) and the robot finds it.
 */
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { byId } from "../../shared/dom";
import { say } from "../../shared/extras";
import { reducedMotion } from "../../shared/motion";
import { agentClick, glide } from "./agent";
import { isWide } from "../../shared/viewport";

const FOUND = [
  "Found it. You can’t hide from me.",
  "Nice spot. Still found it.",
  "That’s not hidden. That’s moved. Amateur.",
  "I’ve seen worse layouts. In production.",
  "Okay, that one was clever. Found it anyway.",
];
const PRAISE_AFTER_HUNTS = 3;

export const setupHunt = () => {
  let hunts = 0;

  const hunt = () => {
    byId("bubble").textContent = FOUND[hunts % FOUND.length];
    const wide = isWide();
    const host = byId("night").getBoundingClientRect();
    const button = byId("submit").getBoundingClientRect();
    // Keep both on screen wherever the button was dropped.
    const beside = (id: string, dx: number, dy: number) => {
      const element = byId(id);
      glide(
        element,
        gsap.utils.clamp(8, host.width - element.getBoundingClientRect().width - 8, button.left - host.left + dx),
        gsap.utils.clamp(60, host.height - 90, button.top - host.top + dy),
      );
    };
    beside("bot", wide ? 160 : 40, wide ? -20 : -80);
    beside("bubble", wide ? 40 : 0, wide ? -80 : -140);
    agentClick();
    if (++hunts === PRAISE_AFTER_HUNTS) say("Congratulations. You are now testing an AI testing agent.");
  };

  Draggable.create("#submit", {
    type: "x,y",
    bounds: "#app",
    onDragStart: () => {
      byId("bubble").textContent = "Hey. Where are you taking that?";
    },
    onDragEnd: hunt,
  });

  byId("submit").addEventListener("click", (event) => {
    // detail is 0 only for keyboard-generated clicks.
    if (event.detail !== 0) return;
    const room = byId("app").clientWidth - 200;
    gsap.to("#submit", {
      x: gsap.utils.random(0, room),
      y: gsap.utils.random(-120, 120),
      duration: reducedMotion ? 0 : 0.4,
      onComplete: hunt,
    });
  });
};
