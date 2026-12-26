/**
 * What one moment of the timeline looks like outside the chapters' own elements.
 * The director starts each frame from `blankShot`; chapters override it in
 * timeline order, so a later chapter wins where two overlap.
 */
import { MIST, SPACE } from "./palette";
import { viewport } from "./viewport";

export interface Shot {
  background: string;
  ink: string;
  /** Text of the header readout, e.g. "Zoom out 10×". */
  readout: string;
  /** Shared star field: opacity, how far it has zoomed and sideways drift in px. */
  stars: { alpha: number; zoom: number; pan: number };
  /** Screen point the certificates open from. */
  portal: [x: number, y: number];
}

export interface Chapter {
  /** Re-reads sizes after a resize, before the next render. */
  measure?: () => void;
  /** Draws the chapter at timeline position `t` and adds its part to the shot. */
  render: (t: number, shot: Shot) => void;
}

export const blankShot = (): Shot => ({
  background: SPACE,
  ink: MIST,
  readout: "",
  stars: { alpha: 0, zoom: 0, pan: 0 },
  portal: [viewport.width / 2, viewport.height / 2],
});
