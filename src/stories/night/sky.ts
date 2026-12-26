/**
 * The 24-hour day. Scroll position becomes a time of day, which drives the sky and hill
 * colours, stars, sun, moon, clock, day bar and chapter name (.sky, .hills, #stars, #sun,
 * #moon, header.hud). Each `section[data-from][data-to]` says which minutes it covers.
 *
 * Times are minutes counted from midnight of day one, so 1080 is 18:00 and the
 * story runs on past 1440 into day two.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { all, byId } from "../../shared/dom";
import { reducedMotion } from "../../shared/motion";
import { isWide } from "../../shared/viewport";
import { boxOf } from "./nav";

const DAY = 1440;
const STORY_START = 1080;
const SUNRISE = 1800;
const STAR_COUNT = 90;

type SkyKey = [time: number, top: string, bottom: string, hills: string];

const SKIES: SkyKey[] = [
  [1080, "#6b3fa0", "#ff8a5c", "#5a2350"], [1230, "#1d1853", "#4a2d86", "#171040"], [1440, "#05061c", "#141236", "#03030f"],
  [1650, "#101033", "#2a2467", "#070718"], [1770, "#3d2f86", "#c0648a", "#2a1748"], [1860, "#9db4ff", "#ffc99a", "#7a5aa8"],
  [2000, "#a8c2ff", "#ffe6c4", "#8c83d0"], [2190, "#a3bdff", "#fff3e0", "#9a92dc"], [2340, "#c3c4ff", "#ffe6bd", "#9a7fc4"],
  [2460, "#d9b8ee", "#ffbe86", "#8a4f84"], [2490, "#8a55a8", "#ff9a6b", "#6a2c5c"], [2520, "#3b2774", "#d9668a", "#2c1442"],
];

const clamp01 = gsap.utils.clamp(0, 1);

/** Scatters the stars and, unless motion is reduced, makes them twinkle. */
export const setupStars = () => {
  byId("stars").innerHTML = Array.from(
    { length: STAR_COUNT },
    () => `<i style="left:${Math.random() * 100}%;top:${Math.random() * 100}%;opacity:${Math.random()}"></i>`,
  ).join("");
  if (!reducedMotion) {
    gsap.to("#stars i", { opacity: 0.15, duration: 1.4, yoyo: true, repeat: -1, stagger: { each: 0.07, from: "random" } });
  }
};

/** WCAG relative luminance (0 black to 1 white), used to choose light or dark text. */
const luminance = (colour: string) =>
  gsap.utils
    .splitColor(colour)
    .slice(0, 3)
    .map((v) => (v / 255 <= 0.04 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4))
    .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);

/** Places the sun or moon along its arc: `arc` 0 is rising at the left, 1 setting at the right. */
const orbit = (orb: HTMLElement, arc: number, shown: boolean) => {
  const size = orb.offsetWidth;
  const low = window.innerHeight * 0.8;
  const high = isWide() ? 92 : 58;
  const x = window.innerWidth * (0.07 + 0.86 * arc) - size / 2;
  // A flattened sine: the orb climbs quickly and lingers near the top.
  const y = low - Math.pow(Math.max(0, Math.sin(Math.PI * arc)), 0.55) * (low - high);
  orb.style.transform = `translate(${x}px, ${y}px)`;
  // The sun and moon stay out of the way of anything you are reading.
  const covering =
    shown &&
    all("[data-clear]").some((el) => {
      const r = el.getBoundingClientRect();
      return r.left < x + size && r.right > x && r.top < y + size && r.bottom > y;
    });
  orb.style.opacity = String(shown ? (covering ? 0.14 : 1) : 0);
};

/**
 * Paints the sky for the current scroll position, then keeps it in step with scrolling,
 * resizing and layout changes. Call after every pinned chapter exists.
 * `onRefresh` runs after ScrollTrigger recalculates the layout.
 */
export const startClock = (onRefresh: () => void) => {
  const chapters = all("section[data-from]");
  /** [scroll position, time of day] pairs, in page order. */
  let anchors: [y: number, time: number][] = [];

  const measure = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    anchors = chapters.flatMap((section): [number, number][] => {
      const box = boxOf(section);
      const top = box.getBoundingClientRect().top + window.scrollY;
      const end = top + Math.max(0, box.offsetHeight - window.innerHeight);
      return [
        [Math.min(top, max), Number(section.dataset.from)],
        [Math.min(end, max), Number(section.dataset.to)],
      ];
    });
  };

  /** Interpolates the time between the two anchors around scroll position `y`. */
  const timeAt = (y: number) => {
    let i = 0;
    while (i < anchors.length - 1 && anchors[i + 1][0] <= y + 1) i++;
    const [a, b] = [anchors[i], anchors[i + 1] || anchors[i]];
    return b[0] > a[0] ? a[1] + (b[1] - a[1]) * clamp01((y - a[0]) / (b[0] - a[0])) : a[1];
  };

  const paint = () => {
    const t = timeAt(window.scrollY);
    let i = 0;
    while (i < SKIES.length - 2 && t >= SKIES[i + 1][0]) i++;
    const [a, b] = [SKIES[i], SKIES[i + 1]];
    const f = clamp01((t - a[0]) / (b[0] - a[0]));
    const mix = (n: 1 | 2 | 3): string => gsap.utils.interpolate(a[n], b[n], f);

    const root = document.documentElement.style;
    root.setProperty("--sky-top", mix(1));
    root.setProperty("--sky-bot", mix(2));
    root.setProperty("--hill", mix(3));
    const light = luminance(gsap.utils.interpolate(mix(1), mix(2), 0.35));
    document.body.classList.toggle("day", light > 0.19);
    byId("stars").style.opacity = String(clamp01((0.16 - light) / 0.12));

    // The sun is up from sunrise; the moon sets just before it and returns at dusk on day two.
    orbit(byId("sun"), clamp01((t - SUNRISE) / 720), t >= SUNRISE);
    orbit(byId("moon"), t > 2400 ? 0 : clamp01((t - STORY_START) / 730), t < 1785 || t > 2505);

    const minutes = Math.floor((t % DAY) / 5) * 5;
    byId("clock").textContent =
      `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
    byId("daydot").style.left = `${((t - STORY_START) / DAY) * 100}%`;
    const here =
      chapters.filter((c) => boxOf(c).getBoundingClientRect().top <= window.innerHeight / 2).pop() ?? chapters[0];
    byId("chapterName").textContent = here.dataset.name ?? "";
  };

  let queued = false;
  const schedule = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      paint();
    });
  };
  const remeasure = () => {
    measure();
    schedule();
  };

  ScrollTrigger.addEventListener("refresh", () => {
    measure();
    paint();
    onRefresh();
  });
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", remeasure);
  new ResizeObserver(remeasure).observe(document.body);
  ScrollTrigger.refresh();
  measure();
  paint();
};
