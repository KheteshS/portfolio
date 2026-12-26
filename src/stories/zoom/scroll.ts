/**
 * Pins #stage and turns scrolling into timeline time, which the director draws.
 * Also wires the jumps: chapter bar (#map), skip link (#skip) and "Zoom out again" (#again).
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { byId } from "../../shared/dom";
import { createDirector } from "./director";
import { CHAPTERS, DURATION, SCROLL_PER_UNIT } from "./timeline";

export const startCamera = (chapterButtons: HTMLButtonElement[]) => {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  const stage = byId("stage");
  const director = createDirector(chapterButtons);
  const state = { t: 0 };
  let trigger: ScrollTrigger | undefined;

  const layout = () => {
    director.measure();
    director.render(state.t);
  };

  const jump = (t: number) => {
    if (!trigger) return;
    scrollTo({ top: trigger.start + (t / DURATION) * (trigger.end - trigger.start), behavior: "instant" });
  };

  chapterButtons.forEach((button, i) => (button.onclick = () => jump(CHAPTERS[i].jumpTo)));
  byId<HTMLAnchorElement>("skip").onclick = (event) => {
    event.preventDefault();
    jump(DURATION);
    // Wait for the scrubbed camera to arrive before moving focus to the email button.
    setTimeout(() => byId("finale").querySelector("a")?.focus(), 900);
  };
  byId("again").onclick = () => scrollTo({ top: 0, behavior: "smooth" });

  // Measuring needs the web fonts, or labels are sized with fallback metrics.
  document.fonts.ready.then(() => {
    layout();
    const tween = gsap.to(state, {
      t: DURATION,
      ease: "none",
      onUpdate: () => director.render(state.t),
      scrollTrigger: {
        trigger: stage,
        start: "top top",
        end: () => "+=" + Math.round(DURATION * stage.clientHeight * SCROLL_PER_UNIT),
        pin: true,
        scrub: 0.5,
        invalidateOnRefresh: true,
        onRefresh: layout,
      },
    });
    trigger = tween.scrollTrigger;
  });
};
