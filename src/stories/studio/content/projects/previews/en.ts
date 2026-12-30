import thumbnailTlx from "../../../assets/thumbnails/tlx.svg";
import thumbnailRepolens from "../../../assets/thumbnails/repolens.svg";
import thumbnailAutomata from "../../../assets/thumbnails/automata.svg";

import type { ProjectPreview } from "../../types";

export default [
  {
    title: "TLX Components",
    slug: "tlx",
    thumbnail: thumbnailTlx,
    description: "Enterprise component library",
  },
  {
    title: "RepoLens",
    slug: "repolens",
    thumbnail: thumbnailRepolens,
    description: "AI repository explorer",
  },
  {
    title: "Automata",
    slug: "automata",
    thumbnail: thumbnailAutomata,
    description: "Enterprise AI testing agent",
  },
] as const satisfies ProjectPreview[];
