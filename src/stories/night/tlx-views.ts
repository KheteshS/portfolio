/** Markup for the three components the TLX bench (#stage) can show. All data is made up. */

const ROWS = [
  ["A-100", "Mirror bracket", "Released", 42],
  ["A-101", "Door seal", "Draft", 7],
  ["B-220", "Cable clip", "Released", 310],
  ["B-221", "Fuse cover", "In review", 18],
  ["C-305", "Step plate", "Draft", 3],
];

/** Placeholder text lines of the given widths. */
const skeleton = (...widths: string[]) =>
  widths.map((width) => `<i class="skel"${width === "100%" ? "" : ` style="width:${width}"`}></i>`).join("");

const table = () =>
  `<table><tr><th>Part</th><th>Name</th><th>Status</th><th>Qty</th></tr>${ROWS.map(
    (row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`,
  ).join("")}</table>`;

const tabs = () =>
  `<div class="tabset" role="tablist">${["Overview", "History", "Settings"]
    .map((name, i) => `<button role="tab" aria-selected="${!i}">${name}</button>`)
    .join("")}</div><div class="pane" role="tabpanel"><b id="paneTitle">Overview</b>${skeleton("100%", "80%", "62%", "74%")}</div>`;

const frame = () =>
  `<div class="frame"><header>Example app</header><aside><div>Parts</div><div>Orders</div><div>Reports</div></aside><div class="pane"><b>Dashboard</b>${skeleton("100%", "70%", "88%")}</div></div>`;

/** Keyed by the `data-view` value of the chips. */
export const stageViews: Record<string, () => string> = { table, tabs, frame };
