/**
 * The tiny app on the hero's rig: which parts exist ([data-need]), its load-time
 * meter (#secs, #bar) and whether it is "full" of features.
 */
import gsap from "gsap";
import { content } from "../../content/portfolio";
import { all, byId } from "../../shared/dom";
import { reducedMotion } from "../../shared/motion";

const figures = (text: string) => (text.match(/[\d.]+/g) ?? []).map(Number);

/** The meter's single numbers for the load-time ranges: the worst before, the middle after. */
export const SLOW_SECONDS = Math.max(...figures(content.impact.loadBefore));
const [fastLow, fastHigh] = figures(content.impact.loadAfter);
export const FAST_SECONDS = (fastLow + fastHigh) / 2;

/** The app window itself (.ui), the top layer of the rig. */
export const appWindow = () => all(".ui")[0];

/** Shows every part introduced by `stage` or earlier; new arrivals slide in. */
export const revealParts = (stage: number) => {
  all("[data-need]").forEach((part) => {
    const on = Number(part.dataset.need) <= stage;
    const was = part.style.display !== "" && part.style.display !== "none";
    const shownAs = part.matches(".wire, .table") ? "block" : "flex";
    part.style.display = on ? shownAs : "none";
    if (on && !was && !reducedMotion) {
      gsap.from(part, { x: 120, opacity: 0, rotation: 3, duration: 0.6, ease: "back.out(1.6)", delay: Math.random() * 0.2 });
    }
  });
};

/** A full app drops its placeholder lines on small screens (see responsive.css). */
export const setFull = (full: boolean) => appWindow().classList.toggle("full", full);

export const renderSpeed = (seconds: number) => {
  byId("secs").textContent = `${seconds.toFixed(1)} s`;
  byId("bar").style.setProperty("--load", String(seconds / SLOW_SECONDS));
};

/** Counts the meter from whatever it reads now to `seconds`. */
export const tweenSpeed = (seconds: number) => {
  const meter = { value: parseFloat(byId("secs").textContent ?? "") };
  gsap.to(meter, { value: seconds, duration: 1.4, ease: "power3.inOut", onUpdate: () => renderSpeed(meter.value) });
};
