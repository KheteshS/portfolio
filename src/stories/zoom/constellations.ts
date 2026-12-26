/**
 * Reads each `.constellation` in #skills and draws its lines and stars into
 * #lines. Markup: `data-stars` places each skill as x,y percentages, `data-shape`
 * lists the stars each line joins (";" between lines), `data-colour` tints it.
 */
import { all, byId } from "../../shared/dom";

interface Constellation {
  name: HTMLElement;
  stars: { label: HTMLElement; at: [number, number]; dot: SVGCircleElement }[];
  lines: { path: SVGPathElement; through: number[] }[];
  colour: string;
}

export const createConstellations = (): Constellation[] => {
  const svg = byId<SVGSVGElement>("lines");
  const add = <K extends keyof SVGElementTagNameMap>(tag: K, attributes: Record<string, string>) => {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value));
    return svg.appendChild(node);
  };

  return all(".constellation", byId("skills")).map((el) => {
    const colour = el.dataset.colour ?? "";
    const positions = (el.dataset.stars ?? "").split(" ").map((pair) => pair.split(",").map(Number) as [number, number]);
    // Lines go in first so that the stars are drawn over them.
    const lines = (el.dataset.shape ?? "")
      .split(";")
      .map((shape) => ({ path: add("path", { pathLength: "1", stroke: colour }), through: shape.split(" ").map(Number) }));
    const stars = all("li", el).map((label, i) => ({
      label,
      // A skill added to content.skills without a position lands mid-constellation.
      at: positions[i] ?? [50, 50],
      dot: add("circle", { fill: colour }),
    }));
    return { name: el.querySelector<HTMLElement>(".cname")!, stars, lines, colour };
  });
};
