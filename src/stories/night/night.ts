/**
 * Chapter one, the night shift (#night). The section is pinned and scrolling steps
 * through five acts: headline, robot, bubble, mock app and test list all change.
 * Under reduced motion the acts are listed in #nightlog instead.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { content } from "../../content/portfolio";
import { all, byId } from "../../shared/dom";
import { reducedMotion } from "../../shared/motion";
import { agentClick, glide, moveButton } from "./agent";
import { isWide } from "../../shared/viewport";
import { popIn, type Chapter } from "./common";

type TestState = [label: string, className: "" | "ok" | "run"];

interface Act {
  title: string;
  say: string;
  bubble: string;
  /** Where the robot goes on desktop: an element and an offset from its top-left corner. */
  perch: () => [target: HTMLElement, dx: number, dy: number];
  /** The bubble's offset from the robot, when the default would cover something. */
  bubbleOffset?: [x: number, y: number];
  buttonMoved: boolean;
  /** One entry per row of #tests. */
  tests: TestState[];
  after?: () => void;
}

const WAITING: TestState = ["waiting", ""];
const PASSED: TestState = ["passed", "ok"];
const HEALED: TestState = ["healed", "ok"];
const RUNNING: TestState = ["running", "run"];

const ACTS: Act[] = [
  {
    title: "He goes home. The robots don’t.",
    say: `${content.projects.automata.name} is an AI testing platform. This is what happens after hours.`,
    bubble: "Shift starts. Coffee not required.",
    perch: () => [byId("app"), -50, -60],
    buttonMoved: false,
    tests: [WAITING, WAITING, WAITING, WAITING],
  },
  {
    title: "Agent clicks Submit. Again.",
    say: "It will do this until morning without a single sigh. Humans can’t relate.",
    bubble: "Clicking. Still clicking. I love my work.",
    perch: () => [byId("submit"), 120, -20],
    buttonMoved: false,
    tests: [PASSED, PASSED, WAITING, WAITING],
    after: agentClick,
  },
  {
    title: "Someone moves the button. Rude.",
    say: "The layout changed. A brittle script would cry. The agent looks, finds it and carries on.",
    bubble: "Nice try. I can see, you know.",
    perch: () => [byId("actions"), byId("actions").clientWidth - 230, -36],
    buttonMoved: true,
    tests: [PASSED, PASSED, HEALED, RUNNING],
    // Wait until the button has mostly settled.
    after: () => window.setTimeout(agentClick, 400),
  },
  {
    title: "APIs next. That part is his.",
    say: "Khetesh built the API testing feature end to end. He is, at this moment, asleep.",
    bubble: "Checking the responses. He’d be proud. If awake.",
    perch: () => [byId("app"), -40, byId("app").offsetHeight - 46],
    bubbleOffset: [96, 62],
    buttonMoved: true,
    tests: [PASSED, PASSED, PASSED, RUNNING],
  },
  {
    title: "Good morning. All green.",
    say: "The team wakes up to a finished report. Khetesh takes the credit, gracefully.",
    bubble: "Don’t mention it. No, really, he won’t.",
    perch: () => [byId("app"), byId("app").clientWidth - 70, -64],
    buttonMoved: true,
    tests: [PASSED, PASSED, PASSED, PASSED],
  },
];

const BUBBLE_OFFSET: [number, number] = [-200, -52];

const markTests = (states: TestState[]) =>
  all("#tests b").forEach((cell, i) => {
    const [label, className] = states[i];
    if (cell.textContent !== label && className === "ok") popIn(cell, 0.4);
    cell.textContent = label;
    cell.className = className;
  });

export const setupNight = () => {
  let current = -1;

  /** Desktop: the robot visits whatever it is testing. Phones: it stands under the app so it covers nothing. */
  const placeRobot = () => {
    if (current < 0) return;
    const app = byId("app");
    const host = byId("night").getBoundingClientRect();
    const place = (id: string, target: HTMLElement, dx: number, dy: number) => {
      const r = target.getBoundingClientRect();
      glide(byId(id), r.left - host.left + dx, r.top - host.top + dy);
    };
    if (isWide()) {
      const { perch, bubbleOffset = BUBBLE_OFFSET } = ACTS[current];
      const [target, dx, dy] = perch();
      place("bot", target, dx, dy);
      place("bubble", target, dx + bubbleOffset[0], dy + bubbleOffset[1]);
    } else {
      place("bot", app, 0, app.offsetHeight + 14);
      place("bubble", app, 76, app.offsetHeight + 30);
    }
  };

  const showAct = (next: number) => {
    if (next === current) return;
    current = next;
    const act = ACTS[next];
    byId("title").textContent = act.title;
    byId("say").textContent = act.say;
    byId("bubble").textContent = act.bubble;
    if (!reducedMotion) {
      gsap.fromTo("#title, #say", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "expo.out", stagger: 0.08 });
    }
    moveButton(act.buttonMoved);
    markTests(act.tests);
    act.after?.();
    placeRobot();
    if (!reducedMotion) {
      gsap.fromTo("#bubble", { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, delay: 0.5, ease: "back.out(2)" });
    }
  };

  const chapter: Chapter = {
    animate: () => {
      showAct(0);
      ScrollTrigger.create({
        trigger: "#night",
        start: "top top",
        end: "+=450%",
        pin: true,
        onUpdate: (self) => showAct(Math.min(ACTS.length - 1, Math.floor(self.progress * ACTS.length))),
      });
    },
    settle: () => {
      showAct(0);
      byId("nightlog").innerHTML = ACTS.map((act) => `<li><h3>${act.title}</h3><p>${act.say}</p></li>`).join("");
      markTests([PASSED, PASSED, HEALED, PASSED]);
    },
  };
  return { ...chapter, placeRobot };
};
