/**
 * "Zoom out": one camera driven by a single scroll timeline, from a button to the
 * developer, his projects, journey, skills and certificates, and back to a button.
 * Markup lives in zoom/index.html; see timeline.ts for when each chapter plays.
 */
import { mountExtras } from "../../shared/extras";
import { reducedMotion } from "../../shared/motion";
import { showAsPage } from "./calm";
import { buildChapterBar } from "./chapter-bar";
import { buildFinale } from "./chapters/finale";
import { buildOpening } from "./chapters/opening";
import { labelStars } from "./chapters/sky";
import { buildUniverse } from "./chapters/space";
import { buildRepoLens } from "./diagrams/repolens";
import { buildTlx } from "./diagrams/tlx";
import { setupPoke } from "./poke";
import { startCamera } from "./scroll";

mountExtras("zoom");
setupPoke();

// Content drawn by script, needed with or without motion.
buildOpening();
buildUniverse();
buildTlx();
buildRepoLens();
labelStars();
buildFinale(); // clones the opening, so it comes after buildOpening
const chapterButtons = buildChapterBar();

if (reducedMotion) showAsPage();
else startCamera(chapterButtons);
