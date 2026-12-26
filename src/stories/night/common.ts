/** The chapter contract and the small helpers several chapters of the night shift share. */
import gsap from "gsap";
import { byId } from "../../shared/dom";
import { reducedMotion } from "../../shared/motion";

/** Hooks main.ts runs, in page order, once fonts are ready. All are optional. */
export interface Chapter {
  /** Creates scroll-driven and looping motion. Skipped under reduced motion. */
  animate?: () => void;
  /** Shows the finished state instead. Runs only under reduced motion. */
  settle?: () => void;
  /** Starts anything that waits for the chapter to scroll into view. */
  watch?: () => void;
}

/** A result landing: starts big and springs down to size. */
export const popIn = (element: Element, duration: number) => {
  if (!reducedMotion) gsap.from(element, { scale: 1.8, duration, ease: "back.out(3)" });
};

/** Calls `enter` / `leave` as the element with this id moves in and out of view. */
export const onVisible = (id: string, enter: () => void, leave?: () => void) =>
  new IntersectionObserver(([entry]) => (entry.isIntersecting ? enter() : leave?.()), { threshold: 0.35 }).observe(byId(id));

/** Wraps `run` so that only the first call does anything. */
export const once = (run: () => void) => {
  let done = false;
  return () => {
    if (done) return;
    done = true;
    run();
  };
};
