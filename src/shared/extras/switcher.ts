/** The "Hear it another way" button that moves between stories. */
import { make } from "../dom";
import { stories, storyIds, type StoryId } from "./stories";
import { hideToast } from "./toast";

const STORAGE_KEY = "ks-stories";

/** Records this visit and returns how many different stories have been opened. */
const countHeard = (current: StoryId) => {
  let seen = new Set<string>([current]);
  try {
    seen = new Set<string>([...JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]"), current]);
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...seen]));
  } catch {
    // Storage can be blocked; the counter just stays at one.
  }
  return storyIds.filter((id) => seen.has(id)).length;
};

export const mountSwitcher = (current: StoryId) => {
  const count = countHeard(current);
  const root = make("nav", "x-switch");
  root.setAttribute("aria-label", "Choose how to hear this portfolio");

  const toggle = make("button", "x-toggle");
  toggle.type = "button";
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-controls", "x-menu");
  toggle.append(make("span", "x-wide", "Hear it another way"), make("span", "x-narrow", "Other stories"));

  const menu = make("div", "x-menu");
  menu.id = "x-menu";
  menu.hidden = true;
  for (const id of storyIds) {
    const story = stories[id];
    const link = make("a");
    link.href = story.href;
    if (id === current) link.setAttribute("aria-current", "page");
    link.append(make("strong", "", story.title), make("span", "", id === current ? "You’re hearing this one." : story.pitch));
    menu.append(link);
  }
  const progress =
    count === storyIds.length
      ? `All ${storyIds.length} heard. You’re more thorough than our test suite.`
      : `${count} of ${storyIds.length} heard. Completionists welcome.`;
  menu.append(make("p", "", progress));

  root.append(menu, toggle);
  document.body.append(root);

  const setOpen = (open: boolean) => {
    menu.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    if (open) hideToast();
  };
  toggle.onclick = () => setOpen(menu.hidden === true);
  window.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || menu.hidden) return;
    setOpen(false);
    toggle.focus();
  });
  window.addEventListener("pointerdown", (event) => {
    if (!root.contains(event.target as Node)) setOpen(false);
  });
};
