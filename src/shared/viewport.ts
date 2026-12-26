/**
 * The phone breakpoint used by the "change" and "night" stories. Their CSS media
 * queries use the same number (`max-width: 900px`), so change both together.
 */
export const PHONE_MAX_WIDTH = 900;

/** True on layouts wider than a phone. Checked live, so it follows window resizes. */
export const isWide = () => window.innerWidth > PHONE_MAX_WIDTH;
