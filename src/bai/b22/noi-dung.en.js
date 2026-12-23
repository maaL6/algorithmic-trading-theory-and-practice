import { nguyen, theo, trong } from '../kiem.js';
import { CA_E, bangHop } from './mo-phong.js';

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 10,
  kiemPhieu: (g) => trong(g, ['khong', 'it', 'vot', 'giam']),
  // e: case on screen. ma: Python draft. dat: all tests passed. cua: weights from the learner’s function in the four cases.
  kiemVan: theo({ e: (x) => trong(x, CA_E), ma: (x) => typeof x === 'string' && x.length <= 8000, dat: (x) => x === true, truot: (x) => nguyen(x, 1, 3), cua: bangHop }),
  tom: {
    y: 'Smart beta sets portfolio weights from a factor such as P/E instead of market cap. The function that sets them has to cope with odd inputs too, like the negative P/E of a company with a loss.',
    choi: 'Watch a Python function split 1 billion VND again after one company’s profit drops, then fix it until all six tests pass.',
  },
  cauHoi: [
    {
      id: 'b22-ban-dat',
      text: 'Your function ranks 300 stocks by [[pe|P/E]], and a company with a P/E of 2 comes out on top. You open its financial statements. Last year it sold a piece of land, so its profit was five times the usual. What do you do before you buy?',
      options: [
        { id: 'bo-bat-thuong', right: true, text: 'Work out the P/E again without the profit from the land', why: 'You can only sell that land once. Without it, the profit is one fifth as big and the P/E is 10, so the company is no longer at the top of the list.' },
        { id: 'rot', text: 'Buy more of it than anything else, since it ranks as the cheapest', why: 'The function only divides two numbers. It can’t tell where the profit came from. Next year there is no land left to sell, profit goes back to normal, and the P/E is 10 even if the price hasn’t moved.' },
        { id: 'bo-pe', text: 'Give up on P/E and pick stocks by instinct', why: 'One odd case tells you to clean your input data. If you throw the rule away as well, you have no way left to check your decisions.' },
        { id: 'chan-duoi', text: 'Drop every stock with a P/E below 5, to be safe', why: 'That does catch the land sale. But it also drops the stocks that really are cheap, and those are the ones you want.' },
      ],
    },
    {
      id: 'b22-nhip-doi',
      text: 'Each time your function runs, it replaces half of the [[danhmuc|portfolio]], and every [[vonggiaodich|round trip]] costs 0.35%. Before costs, running it monthly beats VN-Index by 1.9% a year, quarterly by 1.5% and yearly by 0.9%. Which one do you choose?',
      options: [
        { id: 'thang', text: 'Monthly, because it beats the index by the most', why: 'Replacing half the portfolio twelve times costs 12 × 50% × 0.35% = 2.1% a year. That’s more than the 1.9% you gained.' },
        { id: 'quy', right: true, text: 'Quarterly, with about 0.8% left after costs', why: 'Four changes cost 0.7%, which leaves 0.8%. Running it once a year costs 0.175% and leaves about 0.73%, slightly less.' },
        { id: 'nam', text: 'Yearly, because it costs the least', why: 'The lowest cost doesn’t have to leave you with the most. Take 0.175% off 0.9% and you keep about 0.73%, a little less than with quarterly runs.' },
        { id: 'khong', text: 'None of them, because costs eat up the gain', why: 'That’s only true for monthly runs. With the other two you still beat the index after costs.' },
      ],
    },
    {
      id: 'b22-doi-chuan',
      text: 'You have been running a [[smartbeta|smart-beta]] portfolio for a year. It made 12%, while your [[doichuan|benchmark]], VN-Index, made 14%. What should you tell the people who invested with you?',
      options: [
        { id: 'thua', right: true, text: 'We were 2 points behind the benchmark, but one year is too short to judge the rule', why: 'They expect you to do better than a fund that just copies the index, so tell them plainly that this year you didn’t. Still, one year is only one measurement, and good rules have bad years too.' },
        { id: 'thanh-cong', text: 'It was a good year, because the portfolio made 12%', why: 'Copying VN-Index and leaving it alone would have made 14%. The 12% came from a rising market, and your rule took 2 points off it.' },
        { id: 'hong', text: 'The rule failed, so we’re switching to another factor now', why: 'If you switch after every weak year, you’ll always be chasing whatever won last. No rule would run long enough for you to judge it.' },
        { id: 'them-von', text: 'We’re due for a better year, so now is the time to add money', why: 'Next year’s result doesn’t depend on whether this year was good or bad. Being 2 points behind now doesn’t make a win next year any more likely.' },
      ],
    },
  ],
};
