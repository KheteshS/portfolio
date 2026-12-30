import { Howl } from "howler";

// No audio files are shipped; sound is switched off in utils/features.ts.
const trackLuci = "";
const trackAbout = "";

import type { MusicTrack } from "../types";

export const musicTracks = {
  luci: new Howl({ src: [trackLuci], loop: true, volume: 0, preload: false }),
  about: new Howl({ src: [trackAbout], loop: true, volume: 0, preload: false }),
} as const;

export const BASE_VOLUMES = {
  luci: 0.2,
  about: 0.3,
} as const satisfies Record<MusicTrack, number>;
