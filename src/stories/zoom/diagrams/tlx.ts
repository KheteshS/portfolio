/**
 * TLX diagram (#tlx): the commit grid (#commits), the release pipeline (#pipe)
 * and a tab panel sketch (#rows) with made-up data.
 */
import gsap from "gsap";
import { all, byId } from "../../../shared/dom";
import { content } from "../../../content/portfolio";
import { reducedMotion } from "../../../shared/motion";
import { MIST } from "../palette";
import { gates } from "./gates";

/** Table rows behind each tab, as [name, count]. */
const SKETCHES: [string, string][][] = [
  [["Fuel tank", "2"], ["Nose cone", "1"], ["Big red button", "1"]],
  [["Samosas", "24"], ["Filter coffee", "7"], ["Biscuits", "0"]],
  [["Works on my machine", "41"], ["It’s the cache", "17"], ["Who wrote this? (me)", "9"]],
];

const showTab = (n: number) => {
  all("#tlx .tabs span").forEach((tab, i) => tab.classList.toggle("on", i === n));
  byId("rows").innerHTML = SKETCHES[n].map(([name, count]) => `<tr><td>${name}</td><td>${count}</td></tr>`).join("");
};

/** One square per commit; without motion his are lit from the start. */
export const buildTlx = () => {
  const { mine, total } = content.projects.tlx.commits;
  byId("commits").innerHTML = Array.from(
    { length: total },
    (_, i) => `<i${reducedMotion && i < mine ? ' class="on"' : ""}></i>`,
  ).join("");
  showTab(0);
};

export const animateTlx = () => {
  const tabs = gsap.timeline({ repeat: -1 });
  [1, 2, 0].forEach((n) => tabs.call(showTab, [n], "+=2.2"));
  return [gates(byId<SVGElement>("pipe"), [50, 190, 330, 470], MIST, 0.8), tabs];
};
