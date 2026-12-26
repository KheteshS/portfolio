/**
 * Reduced motion: no camera. The chapters are stacked as an ordinary page
 * (styles/calm.css does the layout; `calm` is set on <html> by mountExtras).
 */
import { all, byId } from "../../shared/dom";

const READING_ORDER = ["zoom", "space", "tlx", "repo", "auto", "years", "skills", "certs", "finale"];

export const showAsPage = () => {
  const stage = byId("stage");
  READING_ORDER.forEach((id) => stage.appendChild(byId(id)));
  // The constellation captions only make sense one at a time under the camera.
  all(".cap", byId("skills")).forEach((caption) => (caption.style.display = "none"));
  byId("again").onclick = () => scrollTo(0, 0);
};
