/**
 * The example repository graph (#graph). The `data-graph` chips switch between the
 * dependency and call layouts, and the nodes glide to their new places.
 */
import gsap from "gsap";
import { all, byId } from "../../shared/dom";
import { reducedMotion } from "../../shared/motion";
import { PHONE_MAX_WIDTH } from "../../shared/viewport";

const LABELS = { web: "web", api: "api", queue: "queue", worker: "worker", db: "database", model: "model" };
type NodeId = keyof typeof LABELS;
type Layout = Record<NodeId, [x: number, y: number]>;

/** Both lists are indexed by `data-graph`: 0 dependencies, 1 calls. */
const WIDE_LAYOUTS: Layout[] = [
  { web: [62, 120], api: [222, 120], queue: [382, 48], worker: [534, 120], db: [382, 192], model: [534, 214] },
  { web: [62, 48], api: [190, 120], queue: [318, 48], worker: [446, 120], db: [318, 200], model: [534, 214] },
];
/** Phones get a squarer layout so the labels stay readable. */
const NARROW_LAYOUTS: Layout[] = [
  { web: [62, 40], api: [200, 40], queue: [338, 108], worker: [200, 176], db: [62, 176], model: [338, 260] },
  { web: [62, 40], api: [200, 108], queue: [338, 40], worker: [338, 176], db: [62, 224], model: [200, 260] },
];
const EDGES: [NodeId, NodeId][][] = [
  [["web", "api"], ["api", "queue"], ["api", "db"], ["worker", "queue"], ["worker", "db"], ["worker", "model"]],
  [["web", "api"], ["api", "queue"], ["queue", "worker"], ["worker", "db"], ["api", "db"], ["worker", "model"]],
];

export const setupGraph = () => {
  const graph = byId<SVGSVGElement>("graph");
  const narrow = window.matchMedia(`(max-width: ${PHONE_MAX_WIDTH}px)`).matches;
  const layouts = narrow ? NARROW_LAYOUTS : WIDE_LAYOUTS;
  if (narrow) graph.setAttribute("viewBox", "0 0 400 300");

  const ids = Object.keys(LABELS) as NodeId[];
  graph.innerHTML =
    EDGES[0].map(() => "<line/>").join("") +
    ids.map((id) => `<g id="n-${id}"><rect x="-52" y="-20" width="104" height="40" rx="11"/><text y="6">${LABELS[id]}</text></g>`).join("");

  let mode = 0;
  /** Live node positions; tweened in place, then redrawn. */
  const spots = Object.fromEntries(
    ids.map((id) => [id, { x: layouts[0][id][0], y: layouts[0][id][1] }]),
  ) as Record<NodeId, { x: number; y: number }>;

  const draw = () => {
    ids.forEach((id) => byId<SVGGElement>(`n-${id}`).setAttribute("transform", `translate(${spots[id].x} ${spots[id].y})`));
    all<SVGLineElement>("line", graph).forEach((line, i) => {
      const [from, to] = EDGES[mode][i];
      line.setAttribute("x1", String(spots[from].x));
      line.setAttribute("y1", String(spots[from].y));
      line.setAttribute("x2", String(spots[to].x));
      line.setAttribute("y2", String(spots[to].y));
    });
  };

  const chips = all<HTMLButtonElement>("[data-graph]");
  chips.forEach((chip) => {
    chip.onclick = () => {
      mode = Number(chip.dataset.graph);
      chips.forEach((other) => other.setAttribute("aria-pressed", String(other === chip)));
      ids.forEach((id) => {
        const [x, y] = layouts[mode][id];
        gsap.to(spots[id], { x, y, duration: reducedMotion ? 0 : 0.7, ease: "expo.inOut", onUpdate: draw });
      });
      draw();
    };
  });
  draw();
};
