/**
 * The TLX chapter (#tlx): a dot per commit (#commits), the component bench (#stage with
 * its `data-view` and `data-mod` chips) and a pretend release through four gates.
 * The bench cycles through its views until the visitor touches it.
 */
import gsap from "gsap";
import { content } from "../../content/portfolio";
import { all, byId } from "../../shared/dom";
import { reducedMotion, sleep } from "../../shared/motion";
import { once, onVisible, type Chapter } from "./common";
import { quip } from "./robot";
import { stageViews } from "./tlx-views";

const GATE_MS = 450;
const CYCLE_MS = 3000;
const CYCLE = ["table", "tabs", "frame"];
/** The example version starts at v2.4.0 and each release bumps the minor number. */
const FIRST_MINOR = 4;

export const setupTlx = (): Chapter => {
  const { commits } = content.projects.tlx;
  const stage = byId("stage");
  const viewChips = all<HTMLButtonElement>("[data-view]");
  /** Set once the visitor uses the bench, which stops the automatic cycling. */
  let touched = false;

  byId("commits").innerHTML = "<i></i>".repeat(commits.total);
  const fillCommits = () =>
    all("#commits i")
      .slice(0, commits.mine)
      .forEach((dot, i) => (reducedMotion ? dot.classList.add("on") : window.setTimeout(() => dot.classList.add("on"), i * 4)));

  const showView = (name: string) => {
    stage.innerHTML = stageViews[name]();
    viewChips.forEach((chip) => chip.setAttribute("aria-pressed", String(chip.dataset.view === name)));
    if (!reducedMotion) {
      gsap.from("#stage tr, #stage .tabset button, #stage .skel, #stage aside div", { x: -24, opacity: 0, duration: 0.35, stagger: 0.04 });
    }
  };

  stage.addEventListener("click", (event) => {
    const tab = (event.target as Element).closest('[role="tab"]');
    if (!tab) return;
    touched = true;
    all('[role="tab"]', stage).forEach((other) => other.setAttribute("aria-selected", String(other === tab)));
    byId("paneTitle").textContent = tab.textContent;
  });
  viewChips.forEach((chip) => {
    chip.onclick = () => {
      touched = true;
      showView(chip.dataset.view ?? CYCLE[0]);
    };
  });
  all<HTMLButtonElement>("[data-mod]").forEach((chip) => {
    chip.onclick = () => {
      touched = true;
      const mod = chip.dataset.mod ?? "";
      chip.setAttribute("aria-pressed", String(stage.classList.toggle(mod)));
      quip("tlx", mod === "dark" ? "Dark mode. He calls this a feature. I call it Tuesday night." : "Compact. For people who want more rows and less joy.");
    };
  });
  showView(CYCLE[0]);

  let releases = 0;
  const button = byId<HTMLButtonElement>("release");
  button.onclick = async () => {
    touched = true;
    button.disabled = true;
    const gates = all("#gates li");
    gates.forEach((gate) => (gate.className = ""));
    for (const gate of gates) {
      gate.className = "run";
      await sleep(GATE_MS);
      gate.className = "ok";
    }
    releases++;
    byId("version").textContent = `v2.${FIRST_MINOR + releases}.0 released (example)`;
    button.disabled = false;
    quip("tlx", "All four gates passed. I’m as surprised as you are.");
  };

  return {
    // The demo arrives the way it works: parts snap onto the bench.
    animate: () => {
      gsap.from("#tlx .demo", { rotation: 4, x: 160, opacity: 0, duration: 0.8, ease: "back.out(1.4)", scrollTrigger: { trigger: "#tlx", start: "top 55%" } });
    },
    settle: fillCommits,
    watch: () => {
      const fillOnce = once(fillCommits);
      let cycle: number | undefined;
      let view = 0;
      onVisible(
        "tlx",
        () => {
          fillOnce();
          if (!reducedMotion) cycle = window.setInterval(() => !touched && showView(CYCLE[++view % CYCLE.length]), CYCLE_MS);
        },
        () => window.clearInterval(cycle),
      );
    },
  };
};
