/**
 * RepoLens diagram (#graph, #answer): the analysis pipeline, a dependency graph
 * growing under it and a chat answer typing itself.
 */
import gsap from "gsap";
import { all, byId } from "../../../shared/dom";
import { CORAL, INK, MIST, SUN } from "../palette";
import { gates } from "./gates";

/** Graph nodes as [x, y] in the SVG's viewBox; HUB is the big dark one. */
const NODES = [[60, 150], [150, 90], [160, 215], [260, 150], [350, 85], [360, 220], [460, 140], [250, 250], [255, 72]];
const HUB = 3;
/** Edges as pairs of node indexes. */
const EDGES = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [4, 6], [5, 6], [2, 7], [1, 8], [8, 4], [7, 5]];

export const buildRepoLens = () => {
  const graph = byId<SVGElement>("graph");
  graph.querySelector(".edges")!.innerHTML = EDGES.map(([a, b]) => `<path pathLength="1" d="M${NODES[a]}L${NODES[b]}"/>`).join("");
  graph.querySelector(".nodes")!.innerHTML = NODES.map(([x, y], i) => {
    const fill = i === HUB ? INK : i % 2 ? SUN : MIST;
    return `<circle cx="${x}" cy="${y}" r="${i === HUB ? 20 : 13}" fill="${fill}" stroke="${INK}" stroke-width="3"/>`;
  }).join("");
};

export const animateRepoLens = () => {
  const graph = byId<SVGElement>("graph");
  const answer = byId("answer");
  const text = answer.textContent ?? "";
  const typed = { n: 0 };
  const chat = gsap.timeline({ repeat: -1, repeatDelay: 3 }).fromTo(
    typed,
    { n: 0 },
    { n: text.length, duration: 2, ease: "none", onUpdate: () => void (answer.textContent = text.slice(0, Math.round(typed.n))) },
  );
  const grow = gsap
    .timeline({ repeat: -1, repeatDelay: 3 })
    .fromTo(
      all<SVGElement>(".nodes circle", graph),
      { scale: 0, transformOrigin: "50% 50%" },
      { scale: 1, duration: 0.4, ease: "back.out(3)", stagger: 0.06 },
    )
    .fromTo(all<SVGElement>(".edges path", graph), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.4, stagger: 0.06 }, 0.2);
  return [gates(graph, [30, 122, 214, 306, 398, 490], CORAL, 0.5), grow, chat];
};
