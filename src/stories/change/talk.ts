/**
 * How later chapters open (.talk blocks): typing dots, then the bubbles pop in turn.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { all, byId } from "../../shared/dom";
import { tailCorner } from "./chat";

/** How long the dots show before the messages arrive, in seconds. */
const DOTS_SECONDS = 0.55;

/** Hides each talk in `section` until it scrolls into view. #afterSend is filled by the composer instead. */
export const talkIn = (section: Element) => {
  all(".talk:not(#afterSend)", section).forEach((talk) => {
    const messages = talk.querySelectorAll(":scope > .msg");
    gsap.set(messages, { autoAlpha: 0, scale: 0.5, transformOrigin: (_: number, el: Element) => tailCorner(el) });
    ScrollTrigger.create({
      trigger: talk,
      start: "top 80%",
      once: true,
      onEnter: () => {
        // Borrow the hero's typing dots.
        const dots = byId("typing").cloneNode(true) as HTMLElement;
        dots.removeAttribute("id");
        dots.classList.add("float");
        dots.style.display = "flex";
        talk.prepend(dots);
        gsap.to(dots.children, { y: -6, duration: 0.2, yoyo: true, repeat: 3, stagger: 0.08 });
        gsap.delayedCall(DOTS_SECONDS, () => {
          dots.remove();
          gsap.to(messages, { autoAlpha: 1, scale: 1, duration: 0.45, ease: "back.out(1.7)", stagger: 0.35 });
        });
      },
    });
  });
};
