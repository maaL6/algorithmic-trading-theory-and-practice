# Writing a lesson

The learner knows Python well and has never traded. A lesson takes 5 to 10 minutes. Good examples to copy from are `src/bai/b02`, `src/bai/b35` and `src/bai/boss01`.

## Files

Each lesson lives in `src/bai/bNN`.

| File | Purpose |
|---|---|
| `noi-dung.js`, `noi-dung.en.js` | Length in minutes, validators, summary and quiz questions. Plain JavaScript |
| `index.jsx`, `index.en.jsx` | The lesson itself, returned as a `<LessonShell>` |
| `mo-phong.js` | The simulation’s calculations, kept apart so they can be tested |
| `bai.test.js` | Recalculates the numbers shown on screen |
| `thu.mjs`, `thu.en.mjs` | A Playwright script that plays the simulation to the end |

Text shown by `mo-phong.js` goes in `chu.js` and `chu.en.js`, so there is only one copy of the calculations.

## The shape of a lesson

1. **Situation** (`intro`): two to four sentences with real amounts, real times and one decision to make.
2. **Guess** (`slip`): a decision or prediction that can be wrong. Don’t ask for a definition. The wrong options should tempt a beginner.
3. **Simulation** (`sim`): the learner acts and sees the consequences. The result refers back to the guess, and `unlock()` opens the explanation.
4. **Explanation** (`explain`): under 200 words for every possible guess, starting from what the learner guessed, with page numbers from `<Page n="10" />`.
5. **Questions** (`cauHoi`): two or three new situations. Each option has its own `why`, and the right answer must not always be the longest.

If someone can click at random and still pass without learning anything, redesign the lesson.

## Boss fights

A boss fight closes each chapter, in `src/bai/bossNN`. It is one story of 5 to 11 rounds that covers every lesson in the chapter. Each option has a `von`, the capital gained or lost. At least two rounds should come with a table to read. Each `text` must make sense without its table, because it also appears in review.

## Numbers

- Numbers from the book must match the book. If the book is wrong, use the right number, say so and link to the errata.
- Fees, taxes, trading hours and APIs change. Use `<HienNay k="…" />`, which shows the date and the source.
- Simulations use fixed seeds and are labeled as simulated. If you picked a seed because it shows the point clearly, say so and show other seeds too.
- Never adjust a simulation to reach the conclusion you wanted.
- Don’t recommend buying or selling anything.

## Design

- The five price board colors appear only inside `.board` and only carry market meaning: purple for ceiling, cyan for floor, yellow for reference, green for up, red for down. Right and wrong answers use neutral colors.
- Design for a 390px phone first. Nothing may scroll sideways at 320px, and touch targets are at least 40px.
- Every button must change something on the page. A disabled button says why.
- Charts have one y-axis, clear units and a label for screen readers.

## Writing

- Speak to the learner as “you”, in short, everyday sentences with specific numbers and people.
- Use your own words. Don’t copy the book.
- Wrap a trading term in `<Term k="…">` or `[[key|text]]` the first time it appears. Keys are in `src/data/glossary.js`.
- The Vietnamese version keeps trade terms in English, such as backtest, slippage and drawdown.
- A button names what it does: “Run 20 sessions”, not “Continue”.
- Use curly quotes. No emoji.

## Python exercises

`<OMa>` from `src/py/o-ma.jsx` runs real Python with the standard library only. Keep the starter code, checks and solution as strings in `mo-phong.js`. The tests must show that the solution passes, the starter code fails and each common mistake is caught. Always wrap the call in a `lambda`:

```python
kiem("Last 3 prices", lambda: sma([1, 1, 10, 11, 12], 3), 11)
kiem_loi("Rejects n = 0", lambda: sma([1], 0), ValueError)
```

## Before you finish

```bash
CHIN_CHI=b03 node --test src/bai/b03 test/moi-bai.test.js test/hai-tieng.test.js
node scripts/thu.mjs b03
node scripts/thu.mjs b03 --en
```

Then play the lesson yourself on a phone-sized screen, in both languages.
