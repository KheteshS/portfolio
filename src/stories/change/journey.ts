/**
 * Journey chapter (#journey): pinned while the chat history (#jlog) arrives entry by
 * entry. #year and #place follow the newest entry's data-year and data-place.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { content } from "../../content/portfolio";
import { all, byId } from "../../shared/dom";
import { tailCorner } from "./chat";

export const setupJourney = () => {
  const entries = all("#jlog > *");
  // Each stop shows history up to one entry. Date chips don't stop alone: they arrive with the next one.
  const stops = entries.flatMap((entry, i) => (entry.classList.contains("day") ? [] : [i + 1]));
  let shown = entries.length;

  /** Shows the first `count` entries, animating the ones that are new. */
  const showHistory = (count: number) => {
    if (count === shown) return;
    entries.forEach((entry, i) => {
      const on = i < count;
      const was = !entry.hidden;
      entry.hidden = !on;
      if (!on || was) return;
      if (entry.classList.contains("react")) {
        gsap.fromTo(
          entry,
          { y: -260, rotation: -25, scale: 2 },
          { y: 0, rotation: 0, scale: 1, duration: 0.7, ease: "bounce.out", overwrite: true },
        );
      } else {
        gsap.fromTo(
          entry,
          { y: 40, scale: 0.7, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.45,
            ease: "back.out(1.6)",
            transformOrigin: tailCorner(entry),
            overwrite: true,
          },
        );
      }
    });
    shown = count;

    const { year = "", place = "" } = entries[count - 1].dataset;
    if (byId("year").textContent !== year) {
      gsap.fromTo("#year", { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, ease: "back.out(2)" });
    }
    byId("year").textContent = year;
    byId("place").textContent = place;
  };

  showHistory(stops[0]);
  ScrollTrigger.create({
    trigger: "#journey",
    start: "top top",
    end: "+=420%",
    pin: true,
    // The extra 0.6 of a stop lets the last entry settle before the pin lets go.
    onUpdate: ({ progress }) => {
      showHistory(stops[Math.min(stops.length - 1, Math.floor(progress * (stops.length + 0.6)))]);
    },
  });
};

/** Reduced motion: the whole history is already on the page, so label it as such. */
export const showJourneyStill = () => {
  byId("year").textContent = `${content.journey.degree.startYear}+`;
  byId("place").textContent = "The whole history, oldest first";
};
