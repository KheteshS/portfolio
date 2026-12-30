import { Color } from "three";

/**
 * Day and night palettes for the 3D scenes. `setThemeMix(0..1)` blends between them, so switching
 * theme fades instead of snapping. The objects exported here are mutated in place, which lets the
 * renderer, the shadow planes and the baked materials all read the current value every frame.
 */
const light = {
  hero: new Color("#f5efe6"),
  contact: new Color("rgb(233, 222, 208)"),
  heroShadow: new Color("rgb(215, 194, 169)"),
  contactShadow: new Color("rgb(208, 185, 156)"),
  tint: new Color(1, 1, 1),
};

const dark = {
  hero: new Color("#1a1930"),
  contact: new Color("#242140"),
  heroShadow: new Color("#0b0a17"),
  contactShadow: new Color("#0b0a17"),
  tint: new Color(0.5, 0.53, 0.76),
};

/** Scene background colours (working colour space). */
export const colors = {
  beigeLight: new Color(),
  beigeDark: new Color(),
};

/** The same colours for the shadow-catcher shader, which writes straight to the screen in sRGB. */
export const shaderColors = {
  hero: new Color(),
  contact: new Color(),
  heroShadow: new Color(),
  contactShadow: new Color(),
};

/** Multiplied into the baked room and contact textures, and into the avatar. White in daylight. */
export const tint = new Color(1, 1, 1);

export const setThemeMix = (mix: number) => {
  colors.beigeLight.lerpColors(light.hero, dark.hero, mix);
  colors.beigeDark.lerpColors(light.contact, dark.contact, mix);
  shaderColors.hero.copy(colors.beigeLight).convertLinearToSRGB();
  shaderColors.contact.copy(colors.beigeDark).convertLinearToSRGB();
  shaderColors.heroShadow.lerpColors(light.heroShadow, dark.heroShadow, mix);
  shaderColors.contactShadow.lerpColors(light.contactShadow, dark.contactShadow, mix);
  tint.lerpColors(light.tint, dark.tint, mix);
};

setThemeMix(0);
