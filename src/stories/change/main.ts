/**
 * “Just one small change”: a client keeps texting, and each scroll chapter is Khetesh's answer.
 * Markup: index.html. Styles: styles.css. Facts: src/content/portfolio.ts.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { mountExtras } from "../../shared/extras";
import { reducedMotion } from "../../shared/motion";
import { setupCertificates } from "./certs";
import { animateTypingDots } from "./chat";
import { setupComposer, setupContact } from "./contact";
import { setupHero, showHeroStill } from "./hero";
import { setupJourney, showJourneyStill } from "./journey";
import { showRepairedTest } from "./loops";
import { setupPlayground } from "./playground";
import { setupProjects } from "./projects";
import { setupSkills, showSkillsStill } from "./skills";

gsap.registerPlugin(ScrollTrigger);
mountExtras("change");

// Usable straight away, with or without motion.
animateTypingDots();
setupPlayground();
setupComposer();

// Layout is measured below, so wait for the real fonts.
document.fonts.ready.then(() => {
  if (reducedMotion) {
    showHeroStill();
    showJourneyStill();
    showSkillsStill();
    showRepairedTest();
    return;
  }
  // Keep page order: each pinned chapter shifts the triggers below it.
  setupHero();
  setupProjects();
  setupJourney();
  setupSkills();
  setupCertificates();
  setupContact();
});
