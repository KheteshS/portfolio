/**
 * Certificates chapter (#certs): each .file flies in from alternate sides, then its
 * download bar (.dl) completes.
 */
import gsap from "gsap";
import { all, byId } from "../../shared/dom";
import { talkIn } from "./talk";

export const setupCertificates = () => {
  talkIn(byId("certs"));
  all(".file").forEach((file, i) => {
    const side = i % 2 ? 1 : -1;
    gsap
      .timeline({ scrollTrigger: { trigger: file, start: "top 98%", end: "top 50%", scrub: 0.4 } })
      .from(file, { x: side * 420, y: 160, rotation: side * 38, opacity: 0, ease: "power3.out", duration: 1 })
      .from(all(".dl i", file), { scaleX: 0, ease: "none", duration: 0.6 });
  });
};
