/**
 * The 3D split at the end of the hero: the app tips back and the API, data and
 * delivery layers (.under) come apart beneath it. Drives #story, #rig, .under, .ui and .tag.
 */
import gsap from "gsap";
import { all, byId } from "../../shared/dom";
import { reducedMotion } from "../../shared/motion";
import { isWide } from "../../shared/viewport";

const RAD = Math.PI / 180;
const MIN_GAP = 36;
/** How the rig looks when fully split: angles in degrees, `maxGap` in px between layers. */
const DESKTOP_VIEW = { tilt: 46, turn: -9, scale: 0.78, maxGap: 135 };
const PHONE_VIEW = { tilt: 40, turn: -5, scale: 0.84, maxGap: 82 };

/** `amount` runs from 0 (one app) to 1 (interface, API, data and delivery pulled apart). */
export const split = (amount: number) => {
  const phone = !isWide();
  const view = phone ? PHONE_VIEW : DESKTOP_VIEW;
  const rig = byId("rig");
  const section = byId("story");
  section.classList.toggle("split", amount > 0.001);

  // On phones the grid rows are still animating, so work out their final height instead of measuring:
  // .split gives the stage 0.725 of what is left after 118px of padding and gap.
  const room = phone && !reducedMotion ? 0.725 * (section.clientHeight - 118) : rig.parentElement!.clientHeight;
  // Share the height the tilted app leaves free (less a 40px margin) between the three gaps.
  const free = room - rig.offsetHeight * view.scale * Math.cos(view.tilt * RAD) - 40;
  const gap = Math.max(MIN_GAP, Math.min(view.maxGap, free / 3));
  // The depth that looks like `gap` once the rig is tilted.
  const depth = gap / Math.sin(view.tilt * RAD);

  gsap.set(rig, { rotationX: view.tilt * amount, rotationZ: view.turn * amount, scale: 1 - (1 - view.scale) * amount });
  // Four layers centred on the rig's own plane: three underneath, the app on top.
  all(".under").forEach((layer, i) => {
    gsap.set(layer, { z: (i - 1.5) * depth * amount, opacity: Math.min(1, amount * 3) });
  });
  gsap.set(".ui", { z: 1.5 * depth * amount });
  gsap.set(".tag", { opacity: amount });
};

const current = { amount: 0 };

/** Eases towards a new split amount, so jumpy scroll input still looks smooth. */
export const splitTo = (amount: number) => {
  gsap.to(current, { amount, duration: 0.45, ease: "power2.out", overwrite: true, onUpdate: () => split(current.amount) });
};

/** Re-measures at the current amount, e.g. after a resize. */
export const redrawSplit = () => split(current.amount);
