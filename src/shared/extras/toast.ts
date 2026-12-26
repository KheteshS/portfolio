/** A single remark at a time, announced politely to screen readers. */
import { make } from "../dom";

export type ToastLink = [label: string, href: string];

let toast: HTMLDivElement | undefined;
let timer = 0;

export const hideToast = () => toast?.classList.remove("on");

/** Creates the (initially hidden) toast. Call once before `say`. */
export const mountToast = () => {
  toast = make("div", "x-toast");
  toast.setAttribute("role", "status");
  document.body.append(toast);
};

/** Shows a short remark for `ms` milliseconds. Links make it useful as well as rude. */
export const say = (text: string, links: ToastLink[] = [], ms = 5200) => {
  if (!toast) return;
  window.clearTimeout(timer);

  const close = make("button", "x-close", "×");
  close.type = "button";
  close.setAttribute("aria-label", "Dismiss message");
  close.onclick = hideToast;

  const body = make("div");
  body.append(make("p", "", text));
  if (links.length) {
    const row = make("p", "x-links");
    for (const [label, href] of links) {
      const link = make("a", "", label);
      link.href = href;
      row.append(link);
    }
    body.append(row);
  }

  toast.replaceChildren(body, close);
  toast.classList.remove("on");
  void toast.offsetWidth; // restart the entrance when one toast replaces another
  toast.classList.add("on");
  timer = window.setTimeout(hideToast, ms);
};
