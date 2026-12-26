/**
 * “You be the client”: the request buttons ([data-req], #anyRequest) under the tiny
 * app. Each sends a message, does something silly to the app and gets a reply.
 */
import gsap from "gsap";
import { all, byId, make } from "../../shared/dom";
import { say } from "../../shared/extras";
import { reducedMotion, sleep } from "../../shared/motion";
import { addBubble } from "./chat";
import { appWindow } from "./tiny-app";

const COMIC_MS = 4000;
const REPLY_MS = 450;
/** The visitor gets told off once they have asked for this many changes. */
const SCOPE_CREEP_AT = 5;
const NOES = ["No.", "Still no.", "I admire the persistence. No."];

let logoAsks = 0;
let asks = 0;
let comicTimer: number | undefined;

/** A from/to tween that is simply skipped under reduced motion. */
const animate = (target: gsap.TweenTarget, from: gsap.TweenVars, to: gsap.TweenVars) => {
  if (!reducedMotion) gsap.fromTo(target, from, to);
};

/** Keyed by data-req. `apply` changes the app and returns Khetesh's reply. */
const requests: Record<string, [ask: string, apply: () => string]> = {
  pop: [
    "Can you make it pop?",
    () => {
      animate(
        appWindow().children,
        { scale: 0.6 },
        { scale: 1, duration: 0.8, ease: "elastic.out(1.2,0.35)", stagger: 0.06, clearProps: "transform" },
      );
      return "Popped. Please never ask me what “pop” means.";
    },
  ],
  comic: [
    "Comic Sans would be fun.",
    () => {
      window.clearTimeout(comicTimer);
      appWindow().classList.add("comic");
      comicTimer = window.setTimeout(() => {
        appWindow().classList.remove("comic");
        addBubble("Time’s up.", "me");
      }, COMIC_MS);
      return "Fine. You have four seconds to enjoy it.";
    },
  ],
  dark: [
    "Can we get dark mode?",
    () => (appWindow().classList.toggle("dark") ? "Done. You’re a developer now." : "Light mode. Bold of you."),
  ],
  ai: [
    "Can you add some AI?",
    () => {
      let [sticker] = all(".sticker", appWindow());
      if (!sticker) {
        sticker = make("span", "sticker", "Now with AI");
        appWindow().append(sticker);
      }
      animate(sticker, { scale: 0, rotation: -200 }, { scale: 1, rotation: 0, duration: 0.7, ease: "back.out(2)" });
      return "Added. It replies “Great question!” to everything.";
    },
  ],
  logo: [
    "Make the logo bigger.",
    () => {
      animate("#logo", { scale: 1 }, { scale: 4, duration: 0.5, ease: "power2.in", yoyo: true, repeat: 1, clearProps: "transform" });
      return NOES[Math.min(logoAsks++, NOES.length - 1)];
    },
  ],
  wipe: [
    "Delete everything and start again.",
    () => {
      // Everything falls off the bottom, waits, then comes back.
      animate(
        appWindow().children,
        { y: 0, rotation: 0 },
        {
          y: 420,
          rotation: () => gsap.utils.random(-40, 40),
          duration: 0.7,
          ease: "power2.in",
          stagger: 0.05,
          yoyo: true,
          repeat: 1,
          repeatDelay: 0.5,
          clearProps: "transform",
        },
      );
      return "Deleted. Restoring from git. Nobody panic.";
    },
  ],
};

const request = (key: string) => {
  const [ask, apply] = requests[key];
  addBubble(ask, "them");
  const reply = apply();
  void sleep(REPLY_MS).then(() => addBubble(reply, "me"));
  if (++asks === SCOPE_CREEP_AT) say("Scope creep detected. Five changes and nobody has mentioned a budget.");
};

export const setupPlayground = () => {
  all("[data-req]").forEach((button) => {
    button.onclick = () => request(button.dataset.req!);
  });
  // Phones show one button that works through the list.
  const keys = Object.keys(requests);
  byId("anyRequest").onclick = () => request(keys[asks % keys.length]);
};
