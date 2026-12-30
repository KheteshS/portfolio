import { ref, watchEffect } from "vue";
import { lenis } from "./useScroll";
import { sizes } from "../utils/sizes";

/**
 * Tracks where the page is scrolled so the fixed header can adapt:
 * - `isDarkTheme`: the header sits over the dark-blue scan section (#about), so it uses light icons.
 * - `isOverContactTitle`: the "Let's work together" title is scrolling under the header, so the
 *   logo (at the left) hides rather than sit on top of the lettering.
 * `onUpdate` receives the #about element and whether it has been scrolled into view.
 */
export const useHeaderTheme = ({
  onUpdate,
}: {
  onUpdate?: (element: HTMLElement | null, boundingClientRect: DOMRect | null, hasScrolledIntoView: boolean) => void;
} = {}) => {
  let aboutElement: HTMLElement | null = null;
  let contactTitle: HTMLElement | null = null;
  const isDarkTheme = ref(false);
  const hasScrolledIntoView = ref(false);
  const isOverContactTitle = ref(false);

  const updateContactOverlap = () => {
    // The contact section mounts late, so look it up on demand.
    contactTitle ??= document.querySelector<HTMLElement>("#contact .contact-title");
    const headerBottom = document.querySelector(".header")?.getBoundingClientRect().bottom ?? 0;
    const title = contactTitle?.getBoundingClientRect();
    isOverContactTitle.value = !!title && title.top < headerBottom && title.bottom > 0;
  };

  const handleScroll = () => {
    updateContactOverlap();

    if (!aboutElement) {
      aboutElement = typeof window !== "undefined" ? document.querySelector("#about") : null;
    }

    if (aboutElement) {
      const aboutBounding = aboutElement.getBoundingClientRect();
      const isLandscape = sizes.isLandscape;
      const isScrolledIntoView = aboutBounding.top - (isLandscape ? sizes.height * 0.225 : 0) < 0;
      const isScrolledPast = aboutBounding.bottom - 36 < 0;

      hasScrolledIntoView.value = isScrolledIntoView;
      isDarkTheme.value = isScrolledIntoView && !isScrolledPast;

      if (typeof onUpdate === "function") {
        onUpdate(aboutElement, aboutBounding, isScrolledIntoView);
      }
    }
  };

  watchEffect((onInvalidate) => {
    if (lenis.value) {
      lenis.value.on("scroll", handleScroll);
    }

    onInvalidate(() => {
      if (lenis.value) {
        lenis.value.off("scroll", handleScroll);
      }
    });
  });

  return {
    isDarkTheme,
    hasScrolledIntoView,
    isOverContactTitle,
  };
};
