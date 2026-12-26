/**
 * The opening button (#poke) has opinions: each click changes its label, shows a
 * remark and, for a few clicks, makes it run away from the pointer.
 */
import gsap from "gsap";
import { byId } from "../../shared/dom";
import { say } from "../../shared/extras";
import { reducedMotion } from "../../shared/motion";

const POKES: [label: string, remark: string][] = [
  ["Saved.", "Saved. Nothing changed."],
  ["Saved?", "Saved again. Still nothing."],
  ["Hmm.", "It’s not a real form, you know."],
  ["Ow.", "I’m a button, not a stress ball."],
  ["Catch me", "Fine. Come and get me."],
  ["Nope", "Too slow. Your reflexes need a performance audit."],
  ["Still no", "He built me to be reliable. He did not say cooperative."],
  ["Save changes", "Okay, you win. Now scroll. I have a universe to show you."],
];

// Entries of POKES during which the button runs: from FIRST_RUN up to, not including, LAST_RUN.
const FIRST_RUN = 4;
const LAST_RUN = 7;

const HOME = { x: 0, y: 0, rotation: 0 };

export const setupPoke = () => {
  const button = byId<HTMLButtonElement>("poke");
  let poked = 0;

  button.onclick = () => {
    const turn = poked % POKES.length;
    const [label, remark] = POKES[turn];
    const runs = turn >= FIRST_RUN && turn < LAST_RUN;
    button.textContent = label;
    say(remark);
    if (!reducedMotion) {
      const reach = Math.min(280, innerWidth * 0.1);
      // It alternates sides, so it is always fleeing back past the pointer.
      gsap.to(
        button,
        runs
          ? { x: (poked % 2 ? -1 : 1) * reach, y: gsap.utils.random(-90, 140), rotation: gsap.utils.random(-8, 8), duration: 0.35, ease: "back.out(2)" }
          : { ...HOME, duration: 0.4 },
      );
      if (!runs) gsap.fromTo(button, { scale: 0.92 }, { scale: 1, duration: 0.6, ease: "elastic.out(1.2,0.35)" });
    }
    poked++;
  };

  // It has to be back in place before the camera pulls away from it.
  addEventListener(
    "scroll",
    () => {
      if (scrollY > 20) gsap.set(button, HOME);
    },
    { passive: true },
  );
};
