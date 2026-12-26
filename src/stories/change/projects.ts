/**
 * Projects chapter (#projects): previews unfold like opened attachments and their
 * demos run while on screen. The TLX commit bar (.cbar) fills with the scroll.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { all, byId } from "../../shared/dom";
import { automataLoop, lensLoop, tlxLoop } from "./loops";
import { talkIn } from "./talk";

export const setupProjects = () => {
  talkIn(byId("projects"));

  all(".preview").forEach((preview) => {
    gsap.fromTo(
      preview,
      { clipPath: "inset(0% 62% 86% 0% round 30px)", scale: 0.86, transformOrigin: "left top" },
      {
        // Negative insets so the drop shadow is not clipped once open.
        clipPath: "inset(-20% -20% -20% -20% round 30px)",
        scale: 1,
        ease: "power1.inOut",
        scrollTrigger: { trigger: preview, start: "top 88%", end: "top 30%", scrub: 0.4 },
      },
    );
  });

  const demos: [id: string, build: () => gsap.core.Timeline][] = [
    ["tlx", tlxLoop],
    ["lens", lensLoop],
    ["auto", automataLoop],
  ];
  demos.forEach(([id, build]) => {
    const demo = build();
    ScrollTrigger.create({
      trigger: `#${id}`,
      start: "top 75%",
      end: "bottom 15%",
      onToggle: ({ isActive }) => {
        if (isActive) demo.play();
        else demo.pause();
      },
    });
  });

  gsap.from(".cbar i", {
    scaleX: 0,
    ease: "none",
    scrollTrigger: { trigger: ".commit", start: "top 95%", end: "top 60%", scrub: true },
  });
};
