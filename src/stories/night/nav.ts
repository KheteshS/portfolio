/** Jumping between chapters: the links in `header.hud` and the "Start the night again" button (#again). */
import { all, byId } from "../../shared/dom";
import { reducedMotion } from "../../shared/motion";

/** The box that takes up a section's scroll space: the pin spacer when ScrollTrigger has pinned it. */
export const boxOf = (section: HTMLElement) => {
  const parent = section.parentElement;
  return parent?.classList.contains("pin-spacer") ? parent : section;
};

/** Goes to the start of a chapter's scroll space, even when the chapter is pinned. */
const goTo = (id: string) =>
  window.scrollTo({
    top: boxOf(byId(id)).getBoundingClientRect().top + window.scrollY,
    behavior: reducedMotion ? "auto" : "smooth",
  });

export const setupNav = () => {
  for (const link of all<HTMLAnchorElement>('.hud a[href^="#"]')) {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      goTo(link.hash.slice(1));
    });
  }
  byId("again").onclick = () => goTo("night");
};
