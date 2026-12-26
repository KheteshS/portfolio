/**
 * One render function for one camera: asks every chapter to draw timeline
 * position `t`, then applies the shared parts (#stage colours, header, star
 * field and chapter bar).
 */
import { byId } from "../../shared/dom";
import { createCertificates } from "./chapters/certificates";
import { createFinale } from "./chapters/finale";
import { createOpening } from "./chapters/opening";
import { createPlanets } from "./chapters/planets";
import { createSky } from "./chapters/sky";
import { createSpace } from "./chapters/space";
import { createYears } from "./chapters/years";
import { INK, MIST } from "./palette";
import { blankShot, type Chapter } from "./shot";
import { createStarfield } from "./starfield";
import { CHAPTERS, TILT } from "./timeline";
import { measureViewport } from "./viewport";

export const createDirector = (chapterButtons: HTMLButtonElement[]) => {
  const stage = byId("stage");
  const header = document.querySelector(".top")!;
  const readout = byId("scale");
  const chapterBar = byId("map");

  const opening = createOpening();
  // Timeline order: later chapters override earlier ones in the shot.
  const chapters: Chapter[] = [
    opening,
    createSpace(opening.tail),
    createPlanets(),
    createYears(),
    createSky(),
    createCertificates(),
    createFinale(),
  ];
  const starfield = createStarfield();

  return {
    measure() {
      measureViewport(stage);
      starfield.measure();
      chapters.forEach((chapter) => chapter.measure?.());
    },

    render(t: number) {
      const shot = blankShot();
      chapters.forEach((chapter) => chapter.render(t, shot));

      stage.style.backgroundColor = shot.background;
      stage.style.color = shot.ink;
      // Light text over the moving universe gets a backing pill.
      header.classList.toggle("flying", t > 5.1 && t < 14.8 && shot.ink === MIST);
      // While the camera tilts up, the ruler still sits behind the chapter bar.
      chapterBar.style.color = t > TILT.from && t < 21.95 ? INK : "";
      readout.textContent = shot.readout;
      starfield.draw(shot.stars);

      const current = CHAPTERS.reduce((found, { from }, i) => (t >= from ? i : found), 0);
      chapterButtons.forEach((button, i) => button.setAttribute("aria-current", String(i === current)));
    },
  };
};
