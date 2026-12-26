/**
 * Clocking off (#contact): the memo (#memo) opens as an email, and the laptop
 * (#screen) closes as the day ends.
 */
import gsap from "gsap";
import { content } from "../../content/portfolio";
import { byId } from "../../shared/dom";
import type { Chapter } from "./common";

const SUBJECT = "A task for the night shift";

export const setupContact = (): Chapter => {
  byId<HTMLFormElement>("memo").onsubmit = (event) => {
    event.preventDefault();
    const body = byId<HTMLTextAreaElement>("task").value;
    window.location.href = `${content.links.email}?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(body)}`;
  };

  return {
    animate: () => {
      gsap.to("#screen", { scaleY: 0.3, svgOrigin: "110 108", ease: "power2.in", scrollTrigger: { trigger: "#contact", start: "top 45%", end: "top 0%", scrub: 0.5 } });
    },
  };
};
