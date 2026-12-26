/**
 * Finale (#contact): the composer (#composer) where the visitor writes the next
 * "small change". Send (#send) is a mailto link kept up to date with the draft.
 */
import gsap from "gsap";
import { content } from "../../content/portfolio";
import { all, byId } from "../../shared/dom";
import { reducedMotion } from "../../shared/motion";
import { message } from "./chat";
import { talkIn } from "./talk";

const SUBJECT = "Just one small change";

/** Text area, suggestion chips ([data-fill]) and send button. */
export const setupComposer = () => {
  const reply = byId<HTMLTextAreaElement>("reply");
  const send = byId<HTMLAnchorElement>("send");
  const hint = byId("hintSend");
  const defaultHint = hint.textContent;

  const draft = () => {
    const query = `subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(reply.value)}`;
    send.href = `${content.links.email}?${query}`;
  };
  reply.addEventListener("input", draft);
  reply.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) send.click();
  });
  all("[data-fill]").forEach((chip) => {
    chip.addEventListener("click", () => {
      reply.value = chip.dataset.fill!;
      draft();
      hint.textContent = chip.dataset.hint ?? defaultHint;
    });
  });

  // The link opens the email app; the page plays along underneath.
  send.addEventListener("click", () => {
    const text = reply.value.trim();
    byId("afterSend").replaceChildren(
      message(text || "(a mysteriously empty change)", "me", "p"),
      message("Your email app has it now. Hit send there and I’ll read it before I say no.", "them", "p"),
    );
    if (!reducedMotion) {
      gsap.from("#afterSend .msg", { scale: 0.5, opacity: 0, duration: 0.45, ease: "back.out(1.8)", stagger: 0.6 });
    }
  });
};

/** The chapter's entrance: the composer unfolds as it scrolls up. */
export const setupContact = () => {
  talkIn(byId("contact"));
  const grow = gsap.fromTo(
    "#composer",
    { clipPath: "inset(0% 55% 82% 0% round 60px)" },
    {
      clipPath: "inset(-20% -20% -20% -20% round 34px)",
      ease: "power1.in",
      scrollTrigger: { trigger: "#composer", start: "top 95%", end: "top 62%", scrub: 0.3 },
    },
  );
  // Keyboard users may focus a half-unfolded composer: open it fully and stop scrubbing.
  byId("composer").addEventListener(
    "focusin",
    () => {
      grow.scrollTrigger!.kill(false, true);
      grow.progress(1);
    },
    { once: true },
  );
};
