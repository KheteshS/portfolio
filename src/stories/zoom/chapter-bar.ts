/** Fills the chapter bar (#map) with one button per chapter; scroll.ts makes them jump. */
import { byId, make } from "../../shared/dom";
import { CHAPTERS } from "./timeline";

export const buildChapterBar = () => {
  const bar = byId("map");
  return CHAPTERS.map(({ name }) => {
    const button = make("button");
    button.type = "button";
    button.append(make("span", "", name));
    bar.append(button);
    return button;
  });
};
