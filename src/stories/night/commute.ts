/**
 * Chapter two, the morning commute (#commute). The tram stays put while the career
 * stops (#world) and the city (#scenery) roll past; each award collected raises a flag.
 */
import gsap from "gsap";
import { content } from "../../content/portfolio";
import { all, byId } from "../../shared/dom";
import type { Chapter } from "./common";
import { quip } from "./robot";

/** What the robot says at each stop. */
const STOP_LINES = [
  "All aboard. He studied first. Allegedly.",
  "An intern. Harmless. Nobody suspected a thing.",
  `${content.impact.queryBefore.replace(/ s$/, " seconds")} to ${content.impact.queryAfter}. The database would like a word.`,
  "Two awards on board. The tram is getting smug.",
  "Third award. He mentors people now. It’s spreading.",
];

/** Ride timeline units: a pause before leaving, then one unit of travel per 1.6 units of scroll. */
const RIDE_LEAD = 0.4;
const RIDE_STEP = 1.6;

const BUILDINGS = 46;
const BLOCK_WIDTH = 92;
const GROUND = 130;

/** Draws a skyline of buildings with a round tree every third plot. */
const drawScenery = () => {
  const scenery = byId<SVGSVGElement>("scenery");
  scenery.setAttribute("width", String(BUILDINGS * BLOCK_WIDTH));
  scenery.innerHTML = Array.from({ length: BUILDINGS }, (_, i) => {
    const x = i * BLOCK_WIDTH;
    const height = 30 + ((i * 37) % 90); // varied but repeatable
    return i % 3 === 2
      ? `<circle cx="${x + 30}" cy="${GROUND - height / 2 - 14}" r="24"/><rect x="${x + 27}" y="${GROUND - height / 2}" width="6" height="${height / 2}"/>`
      : `<rect x="${x}" y="${GROUND - height}" width="62" height="${height}" rx="6"/>`;
  }).join("");
};

export const setupCommute = (): Chapter => {
  const stops = all(".stop");
  const flags = all<SVGGElement>(".flag");
  let stopAt = 0;

  const arrive = (index: number) => {
    if (index === stopAt || !stops[index]) return;
    stopAt = index;
    stops.forEach((stop, i) => stop.classList.toggle("here", i === index));
    const awards = stops.slice(0, index + 1).flatMap((stop) => all(".award", stop)).length;
    flags.forEach((flag, i) => flag.classList.toggle("on", i < awards));
    quip("commute", STOP_LINES[index]);
  };

  drawScenery();

  return {
    animate: () => {
      const stopWidth = () => stops[0].offsetWidth;
      const length = RIDE_LEAD + (stops.length - 1) * RIDE_STEP;
      const ride = gsap.timeline({
        scrollTrigger: { trigger: "#commute", start: "top top", end: "+=380%", pin: true, scrub: 0.5, invalidateOnRefresh: true },
        onUpdate: () => arrive(Math.round(-Number(gsap.getProperty("#world", "x")) / stopWidth())),
      });
      ride
        .to("#scenery", { x: () => -stopWidth() * 2, duration: length, ease: "none" }, 0)
        .to(".wheel", { rotation: 1800, transformOrigin: "50% 50%", duration: length, ease: "none" }, 0);
      for (let i = 1; i < stops.length; i++) {
        ride.to("#world", { x: () => -i * stopWidth(), duration: 1, ease: "power1.inOut" }, RIDE_LEAD + (i - 1) * RIDE_STEP);
      }
    },
    settle: () => {
      flags.forEach((flag) => flag.classList.add("on"));
      stops.forEach((stop) => stop.classList.add("here"));
    },
  };
};
