# Algorithmic Trading: Theory and Practice

An interactive course on algorithmic trading in Vietnam’s stock market. You guess first, play with a simulation, get it wrong, then find out why. Based on the book “Algorithmic Trading Theory and Practice” (ALGOTRADE, 2023).

**Start learning:** [English](https://toolaamrivertrading.pages.dev) | [Tiếng Việt](https://toolaamrivertrading.pages.dev/vi)

- 64 lessons, 12 boss fights and a final project, in English and Vietnamese
- A roadmap that follows your progress, with missed questions coming back after 1, 3 and 7 days
- A trading desk that takes your own algorithm through nine steps, from hypothesis to simulated live trading
- Python exercises that run in the browser
- Light and dark themes
- No account needed: progress stays in your browser, and you can export it to a file

## Run it locally

```bash
npm install
npm run build   # then open dist/index.html
npm test
```

It’s a static site built with Preact and esbuild. Python runs on Pyodide.

## Docs

- [Development](docs/development.md): project layout, the two languages, tests and deployment
- [Writing a lesson](docs/writing-a-lesson.md): the files, the format and the rules

## Note

Prices and orders are simulated unless a page says they come from the book. This is for learning, not investment advice. The book itself isn’t included in this repo.
