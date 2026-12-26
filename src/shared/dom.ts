/** Small DOM helpers shared by the stories and the extras. */

/** The element with this id. Throws when missing, so markup typos surface at once. */
export const byId = <T extends Element = HTMLElement>(id: string): T => {
  const node = document.getElementById(id);
  if (!node) throw new Error(`Missing element #${id}`);
  return node as Element as T;
};

/** All matches as a real array, optionally scoped to `root`. */
export const all = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document): T[] =>
  Array.from(root.querySelectorAll<T>(selector));

/** Creates an element with a class and plain-text content. */
export const make = <K extends keyof HTMLElementTagNameMap>(tag: K, className = "", text = "") => {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
};
