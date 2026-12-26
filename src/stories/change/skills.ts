/**
 * Skills chapter (#skills): the keyboard (#keyboard) tips up into view, then scrolling
 * presses its keys one at a time and #typed names the latest.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { all, byId } from "../../shared/dom";
import { talkIn } from "./talk";

const keys = () => all(".krow li");

/** Holds down the first `count` keys. */
const press = (count: number) => {
  const row = keys();
  row.forEach((key, i) => key.classList.toggle("hit", i < count));
  let typed: string | null = "all of this";
  if (count === 0) typed = "…";
  else if (count < row.length) typed = row[count - 1].textContent;
  byId("typed").textContent = typed;
};

export const setupSkills = () => {
  talkIn(byId("skills"));
  press(0);
  gsap.from("#keyboard", {
    y: 240,
    rotationX: 35,
    transformPerspective: 900,
    transformOrigin: "center top",
    ease: "none",
    scrollTrigger: { trigger: ".composing", start: "top 85%", end: "top 45%", scrub: 0.3 },
  });
  ScrollTrigger.create({
    trigger: ".composing",
    start: "top 55%",
    endTrigger: "#skills",
    end: "bottom 85%",
    onUpdate: ({ progress }) => press(Math.round(progress * keys().length)),
  });
};

/** Reduced motion: every key down. */
export const showSkillsStill = () => press(keys().length);
