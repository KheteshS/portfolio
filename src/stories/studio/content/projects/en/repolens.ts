import type { ProjectContent } from "../../types";

export default {
  title: "RepoLens",
  theme: "dark",
  tags: ["next", "node", "redis", "websockets"],
  source: "https://github.com/KheteshS/repolens",
  description:
    "RepoLens is a personal project that explains a repository to you. Next.js and Express in a Turborepo feed a six-stage async pipeline on BullMQ and Redis that builds dependency and call graphs.<br/><br/>A streaming Gemini chat over WebSocket answers questions about the code. The backend passes 98 of 98 tests.",
} as const satisfies ProjectContent;
