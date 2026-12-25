# Development

The site is static. There is no backend, and nothing the learner does leaves the browser.

## Layout

| Path | What it holds |
|---|---|
| `src/bai/bNN`, `src/bai/bossNN` | One folder per lesson and per boss fight |
| `src/pages` | Roadmap, desk, review, lesson list, progress, glossary, errata, final project |
| `src/ui` | Shared parts: lesson and boss shells, quiz, charts, controls |
| `src/ban`, `src/sim` | The trading desk and the simulations behind it |
| `src/core` | Saved progress, review schedule, seeded random numbers, number formats |
| `src/data` | Lesson list, glossary, errata, current fees and rules with their sources |
| `src/py` | Runs Python in a worker with Pyodide |
| `scripts` | Build helpers and browser checks |

Folder names, identifiers and most code comments are in Vietnamese: `bai` is a lesson, `ban` the desk, `noi-dung` content, `mo-phong` simulation, `thu` a browser check.

## Two languages

| | Page | Script |
|---|---|---|
| English (default) | `dist/index.html` | `en.js` |
| Vietnamese | `dist/vi.html` | `vi.js` |

Both versions share the same code, routes and saved progress.

- Long text lives in a file next to the Vietnamese one: `index.jsx` and `index.en.jsx`. The English build picks up the `.en` file by itself, so never write `.en` in an import path.
- Short text in shared components uses `EN ? 'English' : 'Tiếng Việt'`.
- Question ids, right answers, validators and simulation numbers must be identical in both versions. `test/hai-tieng.test.js` checks this.
- Page numbers point to the matching edition of the book. The two editions differ by a few pages, so look each one up.

## Light and dark

The theme follows the device until the learner presses the switch in the header, and that choice is stored under `chin.nen`. A short script in `src/en.html` and `src/vi.html` sets `data-nen` before the first paint, so the page never flashes.

Both themes are sets of variables at the top of `src/styles/main.css`. The dark one is neutral graphite with a white accent, so prices are the only thing in color. Outside `.board`, use the variables instead of fixed colors, and never borrow the five price board colors: a right answer must not look like a falling price.

## Animations

Every lesson opens its explanation with a short scene, passed to the lesson shell as `canh`.

| File in the lesson folder | What it holds |
|---|---|
| `canh.js` | `GIAY`, the length of each step in seconds, and `khung(t)`, a pure function that returns everything on screen at second `t` |
| `canh.jsx` | Draws that frame as SVG, shared by both languages |
| `canh-chu.js`, `canh-chu.en.js` | One caption per step, plus labels |

Most scenes are put together with `taoCanh` from `src/ui/canh-ve.jsx`, which also has the shared pieces: lines drawn up to a point, bars, grid lines and text. `buocCua` in `src/core/nhip.js` turns a second into a step and the time spent in it. Captions that are slow to compute can be a function `chu()` instead of the array `CHU`.

- A scene plays once when it scrolls into view, then stops on its last frame. It never loops.
- The last frame of every step must read as a still picture, because learners who turn off motion only see those. At a boundary, `khung(t)` returns the end of the earlier step.
- Numbers come from the lesson’s simulation, never typed in. `test/canh.test.js` checks them.
- In the interactive part, `useTien` in `src/core/nhip.js` runs from 0 to 1 when its key changes. Animate button presses and released sliders only, for at most 0.9 seconds. A slider being dragged must follow at once.

## Saved progress

Progress is stored in `localStorage` under `chin.tien-do.v1`. Everything read back is validated in `src/core/state.js`, and an invalid entry is dropped without losing the rest. Don’t rename the key, or existing learners lose their progress.

## Checks

```bash
npm test                    # unit tests, English then Vietnamese
npm run thu                 # plays every lesson and boss fight in Vietnamese
npm run thu -- --en         # the same in English
npm run thu-trang           # shared pages, export and import, language switch
npm run thu-desk            # links between the lessons and the desk
```

Run `npm run build` first. The `thu` scripts drive a real browser, so they need the Playwright browsers on your machine. The browser runs with motion off unless you add `--dong` to `npm run thu`, which also checks that scenes play, pause and stop. Add `--webkit` to `npm run thu` for Safari’s engine, `--nen=toi` for the dark theme and `--tuong-phan` to report text that is hard to read.

## Deployment

The site runs on Cloudflare Pages. A push to GitHub does not update it: build, then upload `dist` with `wrangler pages deploy`. `src/_redirects` sends the old `/en` address to the home page.
