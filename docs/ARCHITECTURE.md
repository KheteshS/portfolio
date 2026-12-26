# Architecture

## How a page is put together

```
story page (HTML)
 ├─ {{placeholders}}  ← filled by vite.config.ts from src/content/portfolio.ts
 ├─ src/stories/<id>/styles.css  → src/shared/base.css + styles/*.css
 └─ src/stories/<id>/main.ts     → one setup function per chapter
                                 → mountExtras(<id>) from src/shared/extras
```

The pages are plain HTML, so their text is readable without JavaScript having
built it. There is no UI framework.

## Shared code (`src/shared/`)

| File | Use it for |
|---|---|
| `base.css` | The reset every story imports first, and `.sr` for screen-reader-only text |
| `dom.ts` | `byId` (throws if missing), `all`, `make` |
| `motion.ts` | `reducedMotion`, and `sleep` that is instant under reduced motion |
| `viewport.ts` | The 900px phone breakpoint used by "change" and "night" |
| `extras/` | What every story gets: switcher, pop-up remarks and visitor reactions |

`extras/` is split into `stories.ts` (the list of stories and their lines),
`switcher.ts`, `toast.ts` (`say("…")`), `banter.ts` (idle, skim, tab switch,
copy and end-of-story reactions) and `extras.css` (tinted per story through
`html[data-story]`).

Move code into `shared/` once a second story needs it, not before.

## The stories (`src/stories/<id>/`)

Each `main.ts` reads as a table of contents, and each module starts with a
comment naming what it does and which markup it drives.

- **change**: chapters are separate modules. `hero.ts`, `stack.ts` and
  `tiny-app.ts` run the opening; `playground.ts` is "You be the client".
- **zoom**: one scroll timeline drives everything. `timeline.ts` says when each
  chapter plays, `director.ts` shows the right one, `chapters/` renders them and
  `diagrams/` draws the project sketches.
- **night**: a chapter returns `animate`, `settle` (reduced motion) and `watch`
  hooks (`common.ts`), which `main.ts` runs in page order. `sky.ts` turns scroll
  position into time of day.

## Rules that are easy to break

- **Create pinned sections in page order.** A pinned chapter moves everything
  below it, so its ScrollTrigger must exist first. `main.ts` keeps this order.
- **Measure after `document.fonts.ready`.** Late fonts change section heights.
- **Always handle reduced motion.** Show the finished state; never leave content
  hidden waiting for an animation.
- **Keep breakpoints in step.** CSS media queries and `viewport.ts` use the same
  number; "zoom" has its own 800px breakpoint.
- **GSAP plugins** are imported from `gsap/<Plugin>` and registered in the story's
  `main.ts` (or, for "zoom", where the camera starts). `tsconfig.json` maps
  `gsap/Draggable` to work around a file-name casing slip in GSAP's typings.

## Adding a story

1. Create `<name>/index.html` and `src/stories/<name>/` with `styles.css`
   (importing `../../shared/base.css`) and `main.ts`.
2. Call `mountExtras("<name>")` in `main.ts`.
3. Add it to `src/shared/extras/stories.ts`, the colour block at the top of
   `extras.css`, and `rollupOptions.input` in `vite.config.ts`.

## Checking a change

`npm run build` type-checks and fills every placeholder, and `npm run lint` checks
style. There are no automated browser tests, so scroll the story you touched at
phone and desktop widths, with and without reduced motion.
