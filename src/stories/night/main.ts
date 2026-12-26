/** "The night shift": one 24-hour day, told as you scroll. Entry point for night/index.html. */
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { mountExtras } from "../../shared/extras";
import { reducedMotion } from "../../shared/motion";
import { setupAutomata } from "./automata";
import type { Chapter } from "./common";
import { setupCommute } from "./commute";
import { setupContact } from "./contact";
import { setupDesk } from "./desk";
import { setupHunt } from "./hunt";
import { setupNav } from "./nav";
import { setupNight } from "./night";
import { setupRepolens } from "./repolens";
import { setupRobots } from "./robot";
import { setupStars, startClock } from "./sky";
import { setupTlx } from "./tlx";
import { setupToolbox } from "./toolbox";

gsap.registerPlugin(ScrollTrigger, Draggable);
mountExtras("night");

setupStars();
const robots = setupRobots(); // first, because other chapters talk through the robot
const night = setupNight();
setupHunt();
setupNav();

// Page order. ScrollTrigger needs the pinned chapters (night, commute) created before
// anything below them; the robots' entrances come after those pins too.
const chapters: Chapter[] = [
  night,
  setupCommute(),
  setupTlx(),
  setupRepolens(),
  setupAutomata(),
  robots,
  setupToolbox(),
  setupDesk(),
  setupContact(),
];

// Wait for the fonts so that pinned sections are measured at their final size.
document.fonts.ready.then(() => {
  chapters.forEach((chapter) => (reducedMotion ? chapter.settle?.() : chapter.animate?.()));
  chapters.forEach((chapter) => chapter.watch?.());
  startClock(night.placeRobot);
});
