/** The paperwork chapter (#desk): certificates get slapped onto the desk, then stamped. */
import gsap from "gsap";
import { all } from "../../shared/dom";
import { PHONE_MAX_WIDTH } from "../../shared/viewport";
import type { Chapter } from "./common";

const drop = (paper: Element, trigger: Element | string, delay: number) =>
  gsap
    .timeline({ delay, scrollTrigger: { trigger, start: "top 72%" } })
    .from(paper, { y: -420, rotation: gsap.utils.random(-40, 40), scale: 1.25, opacity: 0, duration: 0.55, ease: "power3.in" })
    .from(paper.querySelector(".stamp"), { scale: 3.5, opacity: 0, duration: 0.25, ease: "power4.in" }, "+=0.25")
    // The desk jolts under the stamp.
    .fromTo(".desk", { y: 0 }, { y: 5, duration: 0.05, yoyo: true, repeat: 1, immediateRender: false }, ">");

export const setupDesk = (): Chapter => ({
  animate: () => {
    const papers = all(".paper");
    const slap = gsap.matchMedia();
    // Side by side they land one after another; stacked, each waits until it is on screen.
    slap.add(`(min-width: ${PHONE_MAX_WIDTH + 1}px)`, () => {
      papers.forEach((paper, i) => drop(paper, ".desk", i * 0.3));
    });
    slap.add(`(max-width: ${PHONE_MAX_WIDTH}px)`, () => {
      papers.forEach((paper) => drop(paper, paper, 0));
    });
    gsap.to(".steam", { y: -6, opacity: 0.1, duration: 1.4, yoyo: true, repeat: -1 });
  },
});
