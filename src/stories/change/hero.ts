/**
 * Opening chapter (#story): pinned while scrolling plays the client's requests one by
 * one, the tiny app (#logo, #rig) grows to match, then splits into its stack.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { content } from "../../content/portfolio";
import { addBubble, clearLog, showTyping } from "./chat";
import { redrawSplit, split, splitTo } from "./stack";
import { FAST_SECONDS, SLOW_SECONDS, renderSpeed, revealParts, setFull, tweenSpeed } from "./tiny-app";

const { impact } = content;

/** The conversation, one act per entry: what the client asks, what Khetesh answers. */
const acts: [request: string, reply: string][] = [
  ["Hi! I just need a tiny app. Very simple.", "Famous last words. Sure."],
  ["Can it have tables? And tabs? And more tables?", "Done. From the component library, so they match."],
  ["It feels a bit slow.", `Fixed the app frame. ${impact.loadBefore} down to ${impact.loadAfter}.`],
  ["Can it test itself?", "AI agents now test the screens and the APIs."],
  ["Love it. Can you make the logo bigger?", "No."],
  [
    "Deploy on Friday?",
    `Deployments take ${impact.deployMinutesAfter} minutes now, not ${impact.deployMinutesBefore}. Still not Friday.`,
  ],
  ["What did you even build all this with?", "The whole stack. Look underneath."],
];

/** Act indexes at which the app changes. */
const TABLES_ACT = 1;
const FAST_ACT = 2;
const LOGO_ACT = 4;
/** data-need values in the markup stop here. */
const LAST_STAGE = 4;
/** How long Khetesh "types", in ms. The logo gets time to inflate first. */
const TYPING_MS = 800;
const LOGO_TYPING_MS = 1500;
/** The split starts this far into the last act's scroll and takes this many acts' worth. */
const SPLIT_DELAY = 0.15;
const SPLIT_SPAN = 1.3;

let act = -1;
let replyTimer: number | undefined;

/** Jumps to an act: earlier exchanges are restored, then the new request arrives and gets answered. */
const playAct = (next: number) => {
  if (next === act) return;
  act = next;
  window.clearTimeout(replyTimer);

  clearLog();
  acts.slice(0, next).forEach(([request, reply]) => {
    addBubble(request, "them", false);
    addBubble(reply, "me", false);
  });
  addBubble(acts[next][0], "them");
  showTyping(true);

  gsap.set("#logo", { scale: 1, rotation: 0 });
  revealParts(Math.min(LAST_STAGE, next + 1));
  setFull(next >= TABLES_ACT);
  tweenSpeed(next >= FAST_ACT ? FAST_SECONDS : SLOW_SECONDS);
  if (next === LOGO_ACT) gsap.to("#logo", { scale: 7, rotation: -8, duration: 0.7, ease: "power2.in" });

  replyTimer = window.setTimeout(
    () => {
      showTyping(false);
      addBubble(acts[next][1], "me");
      if (next === LOGO_ACT) gsap.to("#logo", { scale: 1, rotation: 0, duration: 0.6, ease: "elastic.out(1,0.45)" });
    },
    next === LOGO_ACT ? LOGO_TYPING_MS : TYPING_MS,
  );
};

export const setupHero = () => {
  playAct(0);
  // One slot of scroll per act, plus one for the split.
  const slots = acts.length + 1;
  ScrollTrigger.create({
    trigger: "#story",
    start: "top top",
    end: "+=560%",
    pin: true,
    onUpdate: ({ progress }) => {
      const position = progress * slots;
      playAct(Math.min(acts.length - 1, Math.floor(position)));
      splitTo(gsap.utils.clamp(0, 1, (position - (acts.length - 1) - SPLIT_DELAY) / SPLIT_SPAN));
    },
  });
  addEventListener("resize", redrawSplit);
};

/** Reduced motion: the whole conversation, the finished app and the split stack at once. */
export const showHeroStill = () => {
  acts.forEach(([request, reply]) => {
    addBubble(request, "them");
    addBubble(reply, "me");
  });
  revealParts(LAST_STAGE);
  setFull(true);
  renderSpeed(FAST_SECONDS);
  split(1);
};
