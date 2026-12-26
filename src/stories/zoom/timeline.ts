/**
 * The cue sheet: where each chapter plays on the single scroll timeline, which
 * runs from 0 (the button) to DURATION (the button again). Windows overlap on
 * purpose, so one chapter can hand over to the next.
 */

export const DURATION = 35;

/** Scroll distance of one timeline unit, as a fraction of the stage height. */
export const SCROLL_PER_UNIT = 0.72;

/** Chapter bar entries. `jumpTo` is where a click lands, `from` when the chapter counts as current. */
export const CHAPTERS = [
  { name: "Button", jumpTo: 0, from: 0 },
  { name: "Universe", jumpTo: 6.1, from: 5 },
  { name: "TLX", jumpTo: 8, from: 6.9 },
  { name: "RepoLens", jumpTo: 10.6, from: 9.5 },
  { name: "Automata", jumpTo: 13.2, from: 12.1 },
  { name: "Years", jumpTo: 15.3, from: 14.9 },
  { name: "Skills", jumpTo: 22.3, from: 21.4 },
  { name: "Certificates", jumpTo: 27.7, from: 26.9 },
  { name: "Email", jumpTo: DURATION, from: 31 },
];

/** The opening button zooms out until here. */
export const OPENING_END = 6;

export const SPACE = { from: 5, to: 15.3 };

/** When each planet's page is on screen. */
export const PLANETS = {
  tlx: { from: 6.95, to: 8.95 },
  repo: { from: 9.55, to: 11.55 },
  auto: { from: 12.15, to: 14.15 },
};

export const YEARS = { from: 14.9, to: 22 };

/** The camera tilts up: the ruler drops away while the sky comes down. */
export const TILT = { from: 21.2, length: 0.8 };

export const SKY = { from: TILT.from, to: 27.5 };

export const CERTIFICATES = { from: 26.85, to: 31.4 };

export const FINALE_FROM = 30.6;
