/** The few DOM writes every chapter makes each frame. */
import { all } from "../../shared/dom";

type Styled = HTMLElement | SVGElement;

export const show = (el: Styled, on: boolean, opacity = 1) => {
  el.style.visibility = on ? "visible" : "hidden";
  el.style.opacity = String(opacity);
};

/** Shows the scene's nth `.cap` and hides the rest; -1 hides them all. */
export const setCaption = (scene: Element, n: number) =>
  all(".cap", scene).forEach((caption, i) => caption.classList.toggle("on", i === n));

/** Moves an element with a transform; `extra` is appended, e.g. a scale. */
export const place = (el: Styled, x: number, y: number, extra = "") => {
  el.style.transform = `translate(${x}px,${y}px) ${extra}`;
};
