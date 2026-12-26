/** Remarks triggered by what the visitor does: idling, skimming, leaving, copying. */
import { content } from "../../content/portfolio";
import { stories, storyIds, type StoryId } from "./stories";
import { say } from "./toast";

const IDLE_AFTER_MS = 30_000;
/** Scrolling this share of the page within SKIM_WINDOW_MS counts as skimming. */
const SKIM_DISTANCE = 0.3;
const SKIM_WINDOW_MS = 2500;
/** Scroll events this long after real input come from code (e.g. nav jumps) and are ignored. */
const PROGRAMMATIC_AFTER_MS = 400;

export const mountBanter = (current: StoryId) => {
  const story = stories[current];
  const { email } = content.profile;
  const spoken = new Set<string>();
  const sayOnce = (key: string, ...args: Parameters<typeof say>) => {
    if (spoken.has(key)) return;
    spoken.add(key);
    say(...args);
  };

  const title = document.title;
  document.addEventListener("visibilitychange", () => {
    document.title = document.hidden ? story.away : title;
  });

  let idleTimer = 0;
  let lastInput = 0;
  const armIdleTimer = () => {
    window.clearTimeout(idleTimer);
    idleTimer = window.setTimeout(() => sayOnce("idle", story.idle), IDLE_AFTER_MS);
  };
  const onInput = () => {
    lastInput = performance.now();
    armIdleTimer();
  };
  for (const type of ["wheel", "touchmove", "keydown", "pointerdown"]) {
    window.addEventListener(type, onInput, { passive: true });
  }
  armIdleTimer();

  let recent: [time: number, progress: number][] = [];
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (max <= 0) return;
    const now = performance.now();
    const progress = window.scrollY / max;
    if (now - lastInput > PROGRAMMATIC_AFTER_MS) {
      recent = [];
      return;
    }
    recent = [...recent.filter(([time]) => now - time < SKIM_WINDOW_MS), [now, progress]];
    if (progress - recent[0][1] > SKIM_DISTANCE) {
      sayOnce(
        "skim",
        "Skimming? Respect. Here’s the short version.",
        [
          ["Email him", content.links.email],
          ["Résumé", content.links.resume],
        ],
        9000,
      );
    }
    if (progress > 0.985) {
      const others = storyIds.filter((id) => id !== current).map((id): [string, string] => [stories[id].title, stories[id].href]);
      window.setTimeout(() => sayOnce("end", story.end, others, 9000), 1800);
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  window.addEventListener("copy", () => {
    if (String(window.getSelection()).includes(email)) say("Copied. Paste responsibly.");
  });
  document.addEventListener("click", (event) => {
    if ((event.target as Element).closest('a[href^="mailto:"]')) {
      say("Excellent choice. Your email app is loading slower than anything he builds.");
    }
  });

  console.log(
    `%cInspecting the source? Good instinct.\nIf you find a bug, it’s a feature. If you find two, email ${email}`,
    "font: 600 14px system-ui; line-height: 1.6",
  );
};
