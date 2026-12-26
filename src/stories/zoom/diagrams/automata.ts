/**
 * Automata diagram (#auto): a test robot clicks a button, the button moves, the
 * robot finds it by sight, waits for a human at MFA, then runs API tests.
 */
import gsap from "gsap";
import { all, byId } from "../../../shared/dom";

export const animateAutomata = () => {
  const target = byId("target");
  const screen = target.parentElement!;
  const cursor = byId<SVGElement>("cursor");
  const vision = byId("vision");
  const digits = all("#mfa i");
  const status = (text: string) => () => void (byId("status").textContent = text);

  // Positions are functions so that repeatRefresh re-reads them after a resize.
  const moved = { x: () => screen.clientWidth * 0.42, y: () => screen.clientHeight * 0.45 };
  const zero = () => 0;
  /** Cursor offset that puts it over the target shifted by (dx, dy); the cursor rests at 70%, 70%. */
  const point = (dx: () => number, dy: () => number) => ({
    x: () => target.offsetLeft + dx() + 80 - screen.clientWidth * 0.7,
    y: () => target.offsetTop + dy() + 20 - screen.clientHeight * 0.7,
  });

  const bot = gsap
    .timeline({ repeat: -1, repeatRefresh: true })
    .call(status("Running a test"), [], 0.01)
    .set(["#mfa", "#api"], { autoAlpha: 0 }, 0)
    .set(target, { x: 0, y: 0 }, 0)
    .set(cursor, { x: 0, y: 0 }, 0)
    .set(digits, { attr: { class: "" } }, 0)
    .to(cursor, { ...point(zero, zero), duration: 0.9, ease: "power2.inOut" }, 0.3)
    .to(target, { ...moved, duration: 0.25, ease: "back.in(2)" })
    .call(status("The button moved. Classic."))
    // The vision box scans the whole screen and closes in on the button.
    .fromTo(
      vision,
      { opacity: 1, x: 6, y: 6, width: () => screen.clientWidth - 12, height: () => screen.clientHeight - 12 },
      {
        x: () => target.offsetLeft + moved.x() - 7,
        y: () => target.offsetTop + moved.y() - 7,
        width: 164,
        height: 58,
        duration: 1.1,
        ease: "power3.inOut",
        immediateRender: false,
      },
      "+=0.6",
    )
    .call(status("Looked at the screen, found it again"))
    .to(cursor, { ...point(moved.x, moved.y), duration: 0.7, ease: "power2.inOut" })
    .to(target, { scale: 0.9, duration: 0.1, yoyo: true, repeat: 1 })
    .set(vision, { opacity: 0 }, "+=0.4")
    .to("#mfa", { autoAlpha: 1, duration: 0.3 })
    .call(status("Paused for a human"));
  digits.forEach((digit) => bot.set(digit, { attr: { class: "on" } }, "+=0.22"));
  bot
    .to("#api", { autoAlpha: 1, duration: 0.3 }, "+=0.6")
    .call(status("API tests: run and checked"))
    .fromTo("#api div", { x: -30, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.35, duration: 0.4, immediateRender: false })
    .to({}, { duration: 2 });
  return [bot];
};
