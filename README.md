# Khetesh Singh Rajpurohit - Portfolio

One portfolio told four ways. Each story is a scroll-driven page with its own
address, and a **Hear it another way** button switches between them.

| Address | Story | Visitor toy |
|---|---|---|
| `/` | Opens the studio (default) | |
| `/change/` | **Just one small change**: a client keeps texting | Play the client and ask for changes |
| `/zoom/` | **Zoom out**: from one button to a developer | The button complains, then runs away |
| `/night/` | **The night shift**: an AI agent works while he sleeps | Hide the Submit button; the robot finds it |
| `/studio/` | **The studio**: a tiny 3D room, a hologram scan, then the work | Scroll: he stands up and gets scanned |

Built with Vite, TypeScript, GSAP, and Vue and Three.js for the studio. It is a static site: no
backend, no environment variables.

The studio is built on [David Heckhoff's open-source portfolio](https://github.com/davidhckh/portfolio-2025)
([david-hckh.com](https://david-hckh.com)), used under his licence for personal and educational
use. See [NOTICE.md](NOTICE.md); the credit must stay visible, and his permission is needed for
any commercial use.

## Run it

Needs Node 20.19+ or 22.12+.

```sh
npm ci
npm run dev       # http://localhost:5173
npm run build     # type-checks, then writes dist/
npm run preview   # serves dist/
npm run lint
```

Links are root-relative, so deploy `dist/` at the root of a domain.

## Edit your details

Facts live in [`src/content/portfolio.ts`](src/content/portfolio.ts): contact
links, roles and dates, awards, certificates, skills and measured results.
Change a value there and all four stories update.

- In a page, write `{{impact.loadAfter}}` or `{{#each skills.ai.items}}…{{/each}}`.
  A misspelt name stops the build.
- In TypeScript, `import { content } from "…/content/portfolio"`.

To replace the résumé, add the PDF to `public/` and update `links.resume`.

Stories are prose, so a few things do not follow the data automatically. Check
these when your facts change:

| What | Where |
|---|---|
| Numbers written as words ("Four teams", "three awards", "four files") | the three `index.html` pages |
| Ruler position and length of each role (`data-m`, `data-span`) | `zoom/index.html` |
| Year and label shown beside the chat history (`data-year`, `data-place`) | `change/index.html` |
| Animated 12 s → 1.5 s load demo | `src/stories/change/`, and `#secs` in `change/index.html` |
| A new job, project, award or certificate | each page needs its own markup for it |

## Where things are

```
change/index.html, zoom/index.html, night/index.html, studio/index.html   one page (`/` redirects to the studio) per story (markup only)
src/content/       facts about you
src/shared/        code used by more than one story
src/stories/<id>/  one story's styles and behaviour
public/            résumé and favicon
```

Read [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) before changing code.

## Content rules

- Lead with full-stack web development.
- Automata is an enterprise testing framework. The contribution is improvements
  to its automation agents and complete ownership of its API-testing feature.
- RepoLens is a personal project that uses Gemini; Automata uses OpenAI.
- The load-time figures are initial application load time in consuming apps.
- Internal work is shown only as concepts with example data, never the real UI.
- Jokes are about software, clients and yourself, never the employer or colleagues.
- Do not add testimonials, logos or metrics without a source.

## Before publishing

- Each story at 390px and 1440px: scroll to the end with no sideways scrolling.
- The story switcher reaches all four addresses and closes with Escape.
- With the system's reduced-motion setting on, everything is readable.
- Email, résumé, GitHub and LinkedIn links work from every story.
