/**
 * Chat bubbles, used by every chapter, and the hero's own log (#log with its #typing dots).
 */
import gsap from "gsap";
import { all, byId, make } from "../../shared/dom";
import { reducedMotion } from "../../shared/motion";

/** "them" is the client, "me" is Khetesh. */
export type Speaker = "them" | "me";

/** A bubble element, not yet in the page. */
export const message = (text: string, who: Speaker, tag: "div" | "p" = "div") => make(tag, `msg ${who}`, text);

/** Bubbles grow out of the bottom corner on their sender's side. */
export const tailCorner = (bubble: Element) => (bubble.matches(".me, .attach") ? "right bottom" : "left bottom");

/** Adds a bubble to the hero log, above the typing dots. */
export const addBubble = (text: string, who: Speaker, pop = !reducedMotion) => {
  const bubble = message(text, who);
  byId("typing").before(bubble);
  if (!pop) return;
  gsap.from(bubble, {
    scale: 0.6,
    y: 20,
    opacity: 0,
    transformOrigin: tailCorner(bubble),
    duration: 0.45,
    ease: "back.out(2)",
  });
};

/** Empties the hero log (the typing dots stay). */
export const clearLog = () => all(".msg", byId("log")).forEach((bubble) => bubble.remove());

export const showTyping = (on: boolean) => {
  byId("typing").style.display = on ? "flex" : "none";
};

export const animateTypingDots = () => {
  if (!reducedMotion) gsap.to("#typing i", { y: -6, duration: 0.3, yoyo: true, repeat: -1, stagger: 0.12 });
};
