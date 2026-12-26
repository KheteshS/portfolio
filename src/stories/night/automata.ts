/**
 * The Automata chapter (#automata): a pretend API test run over #calls that pauses at
 * login until a human presses #approve. It starts by itself when first seen.
 */
import gsap from "gsap";
import { all, byId } from "../../shared/dom";
import { sleep } from "../../shared/motion";
import { once, onVisible, popIn, type Chapter } from "./common";
import { quip } from "./robot";

const CALL_MS = 550;
/** One result per row of #calls. */
const RESULTS = ["200 passed", "200 passed", "201 passed", "204 passed"];

export const setupAutomata = (): Chapter => {
  const cells = all("#calls b");
  const human = byId("human");
  const humanText = byId("humanText");
  const result = byId("result");
  const runButton = byId<HTMLButtonElement>("run");
  let running = false;

  const setCell = (cell: HTMLElement, text: string, className: string) => {
    cell.textContent = text;
    cell.className = className;
  };

  const runTests = () => {
    if (running) return;
    running = true;
    cells.forEach((cell) => setCell(cell, "waiting", ""));
    setCell(cells[0], "needs you", "run");
    human.className = "human";
    humanText.textContent = "Login wants a one-time code. Robots don’t get texts.";
    runButton.disabled = true;
    result.textContent = "Paused at login.";
    quip("automata", "I need a human. Do not make this weird.");
  };

  runButton.onclick = runTests;
  byId("approve").onclick = async () => {
    human.className = "human done";
    humanText.textContent = "Approved by a human. Very reassuring.";
    result.textContent = "Running.";
    quip("automata", "Thank you, human. I’ll take it from here.");
    for (const [i, outcome] of RESULTS.entries()) {
      setCell(cells[i], "running", "run");
      await sleep(CALL_MS);
      setCell(cells[i], outcome, "ok");
      popIn(cells[i], 0.35);
    }
    result.textContent = `${RESULTS.length} of ${RESULTS.length} passed. Report ready.`;
    runButton.textContent = "Run again";
    runButton.disabled = false;
    running = false;
  };

  return {
    // The demo arrives the way it works: the calls line up as a run starts.
    animate: () => {
      gsap.from("#automata .calls li", { x: 90, opacity: 0, duration: 0.45, stagger: 0.14, scrollTrigger: { trigger: "#automata", start: "top 45%" } });
    },
    watch: () => onVisible("automata", once(runTests)),
  };
};
