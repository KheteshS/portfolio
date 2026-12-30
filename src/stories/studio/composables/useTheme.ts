import { ref, nextTick } from "vue";
import gsap from "gsap";
import { setThemeMix } from "../three/common/colors";

export type Theme = "light" | "dark";

const STORAGE_KEY = "portfolio-theme";

const readSaved = (): Theme => {
  try {
    return localStorage.getItem(STORAGE_KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
};

export const theme = ref<Theme>(readSaved());

// 0 is full day, 1 is full night. Tweened, so the 3D scenes fade instead of snapping.
const mix = { value: theme.value === "dark" ? 1 : 0 };

const applyDocument = () => {
  document.documentElement.dataset.theme = theme.value;
  const meta = document.querySelector('meta[name="theme-color"]');
  meta?.setAttribute("content", theme.value === "dark" ? "#1a1930" : "#dfd1bc");
};

applyDocument();
setThemeMix(mix.value);

export const setTheme = (next: Theme, origin?: { x: number; y: number }) => {
  if (next === theme.value) return;

  const commit = (animateMix: boolean) => {
    theme.value = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be blocked; the choice just won't be remembered.
    }
    applyDocument();
    gsap.killTweensOf(mix);
    const target = next === "dark" ? 1 : 0;
    if (!animateMix) {
      mix.value = target;
      setThemeMix(target);
      return;
    }
    gsap.to(mix, {
      value: target,
      duration: 0.6,
      ease: "power2.inOut",
      overwrite: true,
      onUpdate: () => setThemeMix(mix.value),
    });
  };

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!origin || reduceMotion || typeof document.startViewTransition !== "function") {
    commit(true);
    return;
  }

  // The new theme is revealed as a circle growing from the toggle, so the 3D scene must switch at once.
  const radius = Math.hypot(Math.max(origin.x, innerWidth - origin.x), Math.max(origin.y, innerHeight - origin.y));
  const transition = document.startViewTransition(async () => {
    commit(false);
    await nextTick();
  });
  transition.ready
    .then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${origin.x}px ${origin.y}px)`, `circle(${radius}px at ${origin.x}px ${origin.y}px)`] },
        { duration: 700, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    })
    .catch(() => {});
};

export const toggleTheme = (event?: MouseEvent) => {
  let origin: { x: number; y: number } | undefined;
  const el = event?.currentTarget instanceof Element ? event.currentTarget : null;
  if (el) {
    const rect = el.getBoundingClientRect();
    origin = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  } else if (event) {
    origin = { x: event.clientX, y: event.clientY };
  }
  setTheme(theme.value === "dark" ? "light" : "dark", origin);
};
