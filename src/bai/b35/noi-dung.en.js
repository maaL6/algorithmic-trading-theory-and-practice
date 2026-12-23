import { mang, nguyen, theo, trong } from '../kiem.js';

const luat = (x) => nguyen(x, 0, 15);
const khac = (x) => new Set(x).size === x.length;
export const VAN_TOI_DA = 12;

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 10,
  kiemPhieu: (g) => trong(g, ['ba', 'hai', 'mot']),
  kiemVan: theo({
    v: (x) => mang(x, theo({
      chon: (c) => mang(c, luat, 8) && khac(c),
      bo: (c) => mang(c, luat, 16) && khac(c),
      xong: (c) => typeof c === 'boolean',
    }), VAN_TOI_DA) && x.every((d) => Array.isArray(d.chon) && Array.isArray(d.bo)),
    mo: (x) => typeof x === 'boolean',
    xem: (x) => trong(x, ['luat', 'cap']),
  }),
  tom: {
    y: 'An algorithm can shine on the data it was tuned on and still lose on new data, because it memorized the noise. The book offers five ways to avoid overfitting.',
    choi: 'Let the computer suggest one rule after another, decide when to stop, then see how your version does over the next year.',
  },
  thuatNgu: {
    taphuanluyen: ['Training set', 'The slice of past data you use to pick rules and tune parameters. Looking good here proves nothing yet.'],
    taphieuchinh: ['Validation set', 'A slice of past data you never tune on. You only use it to decide which version to stop at.'],
    chuakhop: ['Underfitting', 'The algorithm is still too crude: add a sound rule and it does better even on data it wasn’t tuned on.'],
  },
  cauHoi: [
    {
      id: 'b35-sau-trong-175',
      text: 'You backtest a new idea with 175 parameter sets. 169 lose money. The 6 winners are scattered all over the grid, and one of them made 90%. You have 200 million VND sitting idle. What do you do?',
      options: [
        { id: 'chin-muoi', text: 'Run the 90% set with a small part of the money', why: 'A smaller stake makes the loss smaller. It doesn’t make the idea any better. This is the best of 175 tries, which is exactly where luck tends to end up.' },
        { id: 'ca-sau', text: 'Spread the money across all 6 winners to diversify', why: 'All six come from the same idea and the same stretch of past prices. Splitting the money between them is still one bet, placed six times.' },
        { id: 'bo', right: true, text: 'Stop and drop the hypothesis', why: 'When 169 of 175 sets lose, the hypothesis probably doesn’t hold in this market. The few winners may be down to randomness or overfitting (p. 124).' },
        { id: 'chinh-them', text: 'Run a finer grid search around the 90% set', why: 'Every extra try on the same data is another chance to get lucky, so you will certainly find something prettier. The prettier it gets this way, the less you should believe it.' },
      ],
    },
    {
      id: 'b35-thu-tu',
      text: 'Adding a “no trading on Wednesdays” rule lifts the in-sample return from 24% to 31% a year. Nobody on the team can say what is different about Wednesdays, and the version has to be final this afternoon. What do you do with the rule?',
      options: [
        { id: 'giu', text: 'Keep it. A 7-point gain is too big to be luck', why: 'One of the five weekdays is bound to be the worst. Cut that very day out of the past and the backtest almost has to improve, even if Wednesdays are perfectly ordinary.' },
        { id: 'bo', right: true, text: 'Leave it out until someone can explain it', why: 'If you don’t know why a rule works, you can’t tell when it has stopped working (p. 123). To save it, find a reason first, then test it on data nobody has touched.' },
        { id: 'nua', text: 'Meet halfway: trade Wednesdays with half the capital', why: 'Half size is still a special rule for Wednesdays, learned from the same stretch of data. Half as much noise is still noise.' },
      ],
    },
    {
      id: 'b35-dinh-vung',
      text: 'Two parameter sets for the same algorithm. Set P has a Sharpe ratio of 1.5, but its neighbors only reach 0.3 to 0.6. Set Q has 1.3, and its neighbors all sit between 1.1 and 1.3. You can run only one. Which?',
      options: [
        { id: 'p', text: 'Set P, because 1.5 beats 1.3', why: 'That 1.5 stands alone. If the best value shifts by a single step next year, P lands at 0.3 to 0.6 and loses more than half its Sharpe.' },
        { id: 'giua', text: 'Average the parameters of P and Q', why: 'The average is a third set whose results you have never seen. On a heatmap, the ground between two high points is often low.' },
        { id: 'q', right: true, text: 'Set Q, even though it backtests 0.2 lower', why: 'One step off, Q still gives you at least 1.1. It may not beat P next year, but its result depends less on luck (p. 125).' },
      ],
    },
  ],
};
