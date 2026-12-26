/**
 * The RepoLens chapter (#repolens): the Analyze button runs the six-stage pipeline
 * (#pipe), the `data-ask` chips stream canned answers into #answer, and graph.ts
 * draws the repository.
 */
import gsap from "gsap";
import { all, byId } from "../../shared/dom";
import { reducedMotion, sleep } from "../../shared/motion";
import { once, onVisible, type Chapter } from "./common";
import { setupGraph } from "./graph";

const STAGE_MS = 260;
/** Two characters are typed per tick. */
const TYPE_TICK_MS = 24;

/** Indexed by `data-ask`. */
const ANSWERS = [
  "In this example, web calls api, which drops a job on the queue. The worker does the slow part, so the page doesn’t have to.",
  "You can. web would have nobody to talk to, and you would have a very quiet afternoon followed by a loud one.",
  "api and worker. The web app never touches it, which is exactly the right amount.",
];

const setupChat = () => {
  const answer = byId("answer");
  let typing: number | undefined;
  all<HTMLButtonElement>("[data-ask]").forEach((chip) => {
    chip.onclick = () => {
      const text = ANSWERS[Number(chip.dataset.ask)];
      window.clearInterval(typing);
      if (reducedMotion) {
        answer.textContent = text;
        return;
      }
      let typed = 0;
      answer.setAttribute("aria-busy", "true");
      typing = window.setInterval(() => {
        answer.textContent = text.slice(0, (typed += 2));
        if (typed >= text.length) {
          window.clearInterval(typing);
          answer.removeAttribute("aria-busy");
        }
      }, TYPE_TICK_MS);
    };
  });
};

export const setupRepolens = (): Chapter => {
  setupGraph();
  setupChat();

  /** Identifies the latest run, so pressing Analyze again abandons the previous one. */
  let latestRun = 0;
  const analyse = async () => {
    const run = ++latestRun;
    const segments = all("#pipe i");
    segments.forEach((segment) => segment.classList.remove("on"));
    if (!reducedMotion) gsap.from("#graph g, #graph line", { opacity: 0, duration: 0.4, stagger: 0.12, delay: 0.3 });
    for (const segment of segments) {
      await sleep(STAGE_MS);
      if (run !== latestRun) return;
      segment.classList.add("on");
    }
  };
  byId("analyze").onclick = analyse;

  return {
    // The demo arrives the way it works: the repository is scanned from the top.
    animate: () => {
      gsap.from("#repolens .demo", { clipPath: "inset(0 0 100% 0)", duration: 1.1, ease: "power2.inOut", scrollTrigger: { trigger: "#repolens", start: "top 55%" } });
    },
    settle: () => all("#pipe i").forEach((segment) => segment.classList.add("on")),
    watch: () => {
      if (!reducedMotion) onVisible("repolens", once(analyse));
    },
  };
};
