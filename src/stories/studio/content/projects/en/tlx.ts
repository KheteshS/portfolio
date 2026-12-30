import type { ProjectContent } from "../../types";

export default {
  title: "TLX Components",
  theme: "light",
  tags: ["angular", "typescript"],
  description:
    "TLX is an enterprise component library shared across 10+ platforms: 20+ documented components such as tables, app frames and tab panels, built with Angular and Storybook.<br/><br/>It ships through Azure Pipelines with semantic-release behind SonarQube and Black Duck gates, and cut initial application load in consuming apps from 10–12 s to 1–2 s. I wrote 300 of its 618 commits.",
} as const satisfies ProjectContent;
