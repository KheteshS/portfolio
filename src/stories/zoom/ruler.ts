/**
 * The canvas time ruler (#ruler): role bands, month ticks and award flags.
 * Positions are in months since January 2018.
 */
import { content } from "../../content/portfolio";
import { CORAL, INK, MINT, MIST, SUN, TEAL } from "./palette";
import { fitCanvas, viewport } from "./viewport";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const monthName = (index: number) => MONTHS[index];

/** "Sep 2026" → months since January 2018. */
const monthIndex = (date: string) => {
  const [month, year] = date.split(" ");
  return (Number(year) - 2018) * 12 + MONTHS.indexOf(month);
};

/** Role bands as [from, to, label, colour]; boundaries follow content.journey. */
const ROLES: [number, number, string, string][] = [
  [0, 49, "Student", MIST],
  [49, 54, "Intern", CORAL],
  [54, 62, "Trainee", MINT],
  [62, 88, "Consultant", TEAL],
  [88, 107.8, "Senior developer", CORAL],
];

const { powerhouse, persistentPursuit, risingStar } = content.awards;
const AWARDS = [powerhouse, persistentPursuit, risingStar].map(
  ({ date, shortName }) => [monthIndex(date), shortName] as const,
);

/** Outline of an award flag, relative to its top centre, for a flag `w` wide. */
const flag = (w: number) => [
  [-w / 2, 0],
  [w / 2, 0],
  [w / 2 - 8, 15],
  [w / 2, 30],
  [-w / 2, 30],
  [-w / 2 + 8, 15],
];

export const createRuler = (canvas: HTMLCanvasElement) => {
  const ctx = canvas.getContext("2d")!;
  let top = 0;

  return {
    /** Y coordinate of the ruler's top edge. */
    top: () => top,

    measure() {
      top = Math.round(viewport.height * (viewport.narrow ? 0.71 : 0.69));
      fitCanvas(canvas);
    },

    /** Draws `span` months centred on month `centre`. */
    draw(centre: number, span: number) {
      const { width, height, narrow } = viewport;
      const perMonth = width / span;
      const x = (month: number) => width / 2 + (month - centre) * perMonth;
      const depth = narrow ? 80 : 108;
      const y = top;

      ctx.clearRect(0, 0, width, height);
      ctx.textAlign = "center";
      ROLES.forEach(([from, to, name, colour]) => {
        const left = Math.max(0, x(from));
        const right = Math.min(width, x(to) - 3);
        if (right <= left) return;
        ctx.fillStyle = colour;
        ctx.fillRect(left, y - 30, right - left, 30);
        ctx.fillStyle = colour === TEAL ? MIST : INK;
        ctx.font = "700 15px Figtree, sans-serif";
        if (ctx.measureText(name).width + 12 < right - left) ctx.fillText(name, (left + right) / 2, y - 10);
      });

      ctx.fillStyle = INK;
      ctx.fillRect(0, y, width, depth);
      ctx.textAlign = "left";
      // Starts a year early so that a year label just off the left edge is still drawn.
      for (let m = Math.floor(centre - span / 2) - 12; m <= centre + span / 2 + 1; m++) {
        const px = x(m);
        const month = ((m % 12) + 12) % 12;
        const january = month === 0;
        if (perMonth > 34) {
          ctx.fillStyle = MINT;
          for (let week = 1; week < 4; week++) ctx.fillRect(x(m + week / 4), y, 1, 9);
        }
        ctx.fillStyle = SUN;
        ctx.fillRect(px - 1, y, january ? 4 : 2, january ? depth * 0.42 : 18);
        if (january) {
          ctx.font = `800 ${narrow ? 22 : 34}px Unbounded, sans-serif`;
          ctx.fillText(String(2018 + m / 12), px + 8, y + depth - 14);
        } else if (perMonth > 36) {
          ctx.font = "600 13px Figtree, sans-serif";
          ctx.fillText(MONTHS[month], px + 6, y + 34);
        }
      }

      ctx.textAlign = "center";
      ctx.font = "700 15px Figtree, sans-serif";
      AWARDS.forEach(([month, name]) => {
        const px = x(month);
        const flagWidth = ctx.measureText(name).width + 28;
        const flagTop = y + depth + 12;
        ctx.fillStyle = INK;
        ctx.fillRect(px - 1.5, y + depth, 3, 14);
        ctx.fillStyle = CORAL;
        ctx.beginPath();
        flag(flagWidth).forEach(([dx, dy], i) => ctx[i ? "lineTo" : "moveTo"](px + dx, flagTop + dy));
        ctx.fill();
        ctx.fillStyle = INK;
        ctx.fillText(name, px, flagTop + 20);
      });
    },
  };
};
