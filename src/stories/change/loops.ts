/**
 * The looping demos inside the project previews (#tlx, #lens, #auto).
 * Each returns a paused timeline; positions in it are in seconds.
 */
import gsap from "gsap";
import { all, byId } from "../../shared/dom";

/** The new release moves the Submit button here and renames it. */
const MOVED_BUTTON = { left: "56%", top: "16%" };
const MOVED_LABEL = "Send request";

const loop = () => gsap.timeline({ repeat: -1, paused: true });

/** Component library: every 2.2s the next tab lights up and the rows rotate and slide in. */
export const tlxLoop = () => {
  const preview = byId("tlx");
  const tabs = all(".ptabs span", preview);
  const [rows] = all(".prows", preview);
  const timeline = loop();
  [1, 2, 0].forEach((active, step) => {
    const at = 2 + step * 2.2;
    timeline
      .call(
        () => {
          tabs.forEach((tab, i) => tab.classList.toggle("on", i === active));
          rows.append(rows.children[0]);
        },
        undefined,
        at,
      )
      .fromTo(
        rows.children,
        { x: 40, opacity: 0.1 },
        { x: 0, opacity: 1, duration: 0.4, stagger: 0.07, immediateRender: false },
        at + 0.02,
      );
  });
  return timeline.to({}, { duration: 1 });
};

/** RepoLens: the pipeline fills, the call graph draws itself, then the answer streams word by word. */
export const lensLoop = () => {
  const preview = byId("lens");
  const answer = byId("answer");
  const words = (answer.textContent ?? "").split(" ");
  const nodes = all<SVGGElement>(".graph g", preview);
  const stages = all(".pipe i", preview);
  const [edge] = all<SVGPathElement>(".edge", preview);
  const length = edge.getTotalLength();
  /** When each node lights: upload route, retry worker, createJob, queue. */
  const nodeTimes = [1.5, 1.7, 2.4, 3.1];
  const answerAt = 3.3;
  const perWord = 0.14;

  const timeline = loop();
  timeline.call(
    () => {
      nodes.forEach((node) => node.classList.remove("hot"));
      stages.forEach((stage) => stage.classList.remove("on"));
      answer.textContent = "…";
    },
    undefined,
    0.01,
  );
  stages.forEach((stage, i) => timeline.call(() => stage.classList.add("on"), undefined, 0.2 + i * 0.22));
  // Dash the edge with its own length, then slide the dash in to "draw" it.
  timeline.fromTo(
    edge,
    { strokeDasharray: length, strokeDashoffset: length },
    { strokeDashoffset: 0, duration: 1.6, ease: "none" },
    1.5,
  );
  nodes.forEach((node, i) => timeline.call(() => node.classList.add("hot"), undefined, nodeTimes[i]));
  words.forEach((_, i) => {
    timeline.call(
      () => {
        answer.textContent = words.slice(0, i + 1).join(" ");
      },
      undefined,
      answerAt + i * perWord,
    );
  });
  // Hold the finished answer before starting over.
  return timeline.to({}, { duration: 3 }, answerAt + words.length * perWord);
};

/** Automata: a test clicks Submit, a release moves it, vision finds it again, a human approves the login. */
export const automataLoop = () => {
  const preview = byId("auto");
  const [button] = all(".btn", preview);
  const [cursor] = all<SVGSVGElement>(".app svg", preview);
  const [seen] = all(".seen", preview);
  const [log] = all(".runlog", preview);
  const note = (text: string, tone = "") => () => {
    log.textContent = text;
    log.className = `runlog ${tone}`;
  };
  const timeline = loop();
  const move = (left: string, top: string, at: number) =>
    timeline.to(cursor, { left, top, duration: 0.7, ease: "power2.inOut" }, at);
  const click = (at: number) =>
    timeline.fromTo(cursor, { scale: 1 }, { scale: 0.6, duration: 0.12, yoyo: true, repeat: 1, immediateRender: false }, at);

  timeline
    .set(button, { left: "6%", top: "64%", textContent: "Submit" }, 0)
    .set(seen, { opacity: 0 }, 0)
    .set(cursor, { left: "66%", top: "60%" }, 0)
    .call(note("Running step 3: submit the form"), undefined, 0.01);
  move("17%", "75%", 0.3);
  click(1.1);
  timeline.call(note("Clicked Submit. Passed."), undefined, 1.2);
  move("66%", "60%", 2.4);
  timeline
    .call(note("A new release arrives"), undefined, 2.4)
    .to(button, { ...MOVED_BUTTON, duration: 0.6, ease: "back.inOut(2)" }, 2.7)
    .set(button, { textContent: MOVED_LABEL }, 3);
  // The old script clicks where the button used to be.
  move("17%", "75%", 3.7);
  click(4.5);
  timeline.call(note("Submit button not found.", "bad"), undefined, 4.6);
  timeline
    .fromTo(seen, { opacity: 0, scale: 1.6 }, { opacity: 1, scale: 1, duration: 0.6, immediateRender: false }, 5.6)
    .call(note("Looking at the screen for it", "human"), undefined, 5.6);
  move("70%", "27%", 6.5);
  click(7.3);
  timeline
    .call(note("Button moved. Found it by looking. Passed."), undefined, 7.4)
    .call(note("Sign-in wants a code. Waiting for a human.", "human"), undefined, 9)
    .call(note("A human approved it. Carrying on to the APIs."), undefined, 10.8)
    .fromTo(
      all(".apis li", preview),
      { x: -40, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.4, stagger: 0.4, immediateRender: false },
      10.9,
    );
  return timeline.to({}, { duration: 2.5 });
};

/** Reduced motion: the Automata preview rests on the healed state. */
export const showRepairedTest = () => {
  gsap.set("#auto .btn", { ...MOVED_BUTTON, textContent: MOVED_LABEL });
  gsap.set("#auto .seen", { opacity: 1 });
};
