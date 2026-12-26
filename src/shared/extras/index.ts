/**
 * The layer every story shares. Call `mountExtras(id)` once per page to get the
 * story switcher, toasts and reactions; use `say` for one-off remarks.
 */
import { reducedMotion } from "../motion";
import { mountBanter } from "./banter";
import type { StoryId } from "./stories";
import { mountSwitcher } from "./switcher";
import { mountToast } from "./toast";
import "./extras.css";

export { say } from "./toast";
export type { StoryId } from "./stories";

/** Also tags <html> with `data-story` (used for theming) and `calm` under reduced motion. */
export const mountExtras = (current: StoryId) => {
  document.documentElement.dataset.story = current;
  if (reducedMotion) document.documentElement.classList.add("calm");
  mountToast();
  mountSwitcher(current);
  mountBanter(current);
};
