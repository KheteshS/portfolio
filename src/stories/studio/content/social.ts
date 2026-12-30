import { content } from "../../../content/portfolio";

/** Names of the icons the studio can draw; see `icons` in components/Social.vue. */
export type SocialName = "mail" | "github" | "linkedin" | "resume";

/**
 * The round buttons shown in the footer and the contact section, in display order.
 * URLs come from src/content/portfolio.ts so they are edited in one place.
 */
export const social = [
  { url: content.links.email, name: "mail" },
  { url: content.links.github, name: "github" },
  { url: content.links.linkedin, name: "linkedin" },
  { url: content.links.resume, name: "resume" },
] as const satisfies { url: string; name: SocialName }[];
