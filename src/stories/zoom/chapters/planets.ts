/**
 * Planet pages (#tlx, #repo, #auto): each grows out of its planet, plays its
 * living diagram while on screen, then flies past the lens.
 */
import { all, byId } from "../../../shared/dom";
import { content } from "../../../content/portfolio";
import { animateAutomata } from "../diagrams/automata";
import { animateRepoLens } from "../diagrams/repolens";
import { animateTlx } from "../diagrams/tlx";
import { clamp, ease, lerp } from "../math";
import { INK, MIST } from "../palette";
import { show } from "../scene";
import type { Chapter, Shot } from "../shot";
import { PLANETS } from "../timeline";

/** Time taken to arrive on, or leave, a planet. */
const FADE = 0.42;

export const createPlanets = (): Chapter => {
  const living = { tlx: animateTlx(), repo: animateRepoLens(), auto: animateAutomata() };
  Object.values(living).flat().forEach((timeline) => timeline.pause());

  const planets = (Object.keys(PLANETS) as (keyof typeof PLANETS)[]).map((id) => ({ id, el: byId(id), ...PLANETS[id] }));
  const { mine } = content.projects.tlx.commits;
  const myCommits = all("#commits i").slice(0, mine);
  let lit = -1;

  const renderPages = (t: number) =>
    planets.forEach(({ el, id, from, to }) => {
      const on = t > from && t < to;
      const arriving = clamp((t - from) / FADE);
      const leaving = clamp((t - (to - FADE)) / FADE);
      show(el, on, ease(arriving) * (1 - ease(leaving)));
      living[id].forEach((timeline) => {
        if (!on) timeline.pause();
        else if (timeline.paused()) timeline.play();
      });
      if (!on) return;

      // Content grows out of the planet on the way in and flies past the lens on the way out.
      const [copy, diagram] = el.firstElementChild!.children as HTMLCollectionOf<HTMLElement>;
      copy.style.transform = `scale(${lerp(0.55, 1, ease(arriving)) + ease(leaving) * 0.5})`;
      diagram.style.transform = `scale(${lerp(0.25, 1, ease(arriving * 0.9)) + ease(leaving) * 0.9})`;

      if (id === "tlx") {
        // His commits light up one by one.
        const count = Math.round(mine * clamp((t - 7.25) / 0.7));
        if (count !== lit) {
          myCommits.forEach((dot, i) => dot.classList.toggle("on", i < count));
          lit = count;
        }
      }
    });

  return {
    render(t: number, shot: Shot) {
      renderPages(t);
      if (t < 6.6 || t >= 15.1) return;
      shot.readout = t < 8.8 ? "Zoom in: TLX" : t < 11.4 ? "Zoom in: RepoLens" : t < 14 ? "Zoom in: Automata" : "Zoom in: him";
      // Dark text once a planet (or, at the end, the sun) fills the screen.
      const landed = planets.some(({ from, to }) => t > from + 0.2 && t < to - 0.2);
      shot.ink = landed || t > 14.8 ? INK : MIST;
    },
  };
};
