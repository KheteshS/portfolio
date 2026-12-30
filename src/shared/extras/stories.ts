/** The ways of telling the portfolio, and the lines the shared extras use for each. */

export type StoryId = "change" | "zoom" | "night" | "studio";

export interface Story {
  href: string;
  title: string;
  /** One line shown in the story switcher. */
  pitch: string;
  /** Tab title while the visitor is looking elsewhere. */
  away: string;
  /** Remark after a while without input. */
  idle: string;
  /** Remark on reaching the end. */
  end: string;
}

export const stories: Record<StoryId, Story> = {
  change: {
    href: "/change/",
    title: "Just one small change",
    pitch: "A client keeps texting. You’ve met this client.",
    away: "Seen. Not replied.",
    idle: "The client is typing… has been typing for a while, actually.",
    end: "That was the client’s version. He disputes parts of it.",
  },
  zoom: {
    href: "/zoom/",
    title: "Zoom out",
    pitch: "It starts with one button. It gets out of hand.",
    away: "The button misses you.",
    idle: "Still there? The button is getting anxious.",
    end: "That was the button’s version. It’s a little biased.",
  },
  night: {
    href: "/night/",
    title: "The night shift",
    pitch: "He sleeps. The robots don’t.",
    away: "The robot saw you leave.",
    idle: "You’ve gone quiet. The robot assumes you’re testing its patience.",
    end: "That was the robot’s version. It has been awake all night.",
  },
  studio: {
    href: "/studio/",
    title: "The studio",
    pitch: "A tiny 3D room, a tiny 3D him. Poke the lamp.",
    away: "The lamp is still on.",
    idle: "Still there? The tiny developer is pretending to type.",
    end: "That was the tiny developer’s version. He types faster in 3D.",
  },
};

export const storyIds = Object.keys(stories) as StoryId[];
