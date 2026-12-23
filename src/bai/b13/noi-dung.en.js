import { nguyen, theo, trong } from '../kiem.js';

// Question and option ids must match noi-dung.js: saved progress and the review schedule look them up by id.
export default {
  phut: 9,
  kiemPhieu: (g) => trong(g, ['mat40', 'hoa', 'lai10', 'lai50']),
  kiemVan: theo({
    lo: (x) => typeof x === 'boolean',
    ca: (x) => nguyen(x, 1, 3),
    n: (x) => nguyen(x, 0, 10),
    nop: (x) => trong(x, [0, 10, 50, 60]),
  }),
  tom: {
    y: 'A market-neutral strategy buys and sells at the same time with equal market risk on both sides, so the result depends only on whether your basket beats the market. When beta isn’t 1 you need a different number of contracts, and you always need spare cash for margin calls.',
    choi: 'Move the market and the basket until you lose money, find how many contracts to sell when the basket moves more than the market, then take a call from your broker.',
  },
  thuatNgu: {
    chanlenh: ['Leg', 'One half of a paired trade. The long leg is the part you bought and the short leg is the part you sold. The two move in opposite directions, so they offset each other.'],
  },
  cauHoi: [
    {
      id: 'b13-may-hop-dong',
      text: 'Your stock basket is worth 800 million VND and has a [[beta|beta]] of 0.9. VN30 futures are at 1,200 points, and each point is worth 100,000 VND. How many contracts should you sell so that your portfolio hardly moves with the market?',
      options: [
        { id: 'nam', text: '5 contracts, as in the book’s example', why: 'Five contracts were right for a basket worth 500 million, a beta of 1 and an index at 1,000 points. All three numbers are different here.' },
        { id: 'sau', right: true, text: '6 contracts', why: 'The part that moves with the market is 0.9 × 800 = 720 million. One contract is worth 1,200 × 100,000 VND = 120 million. 720 ÷ 120 = 6.' },
        { id: 'bay', text: '7 contracts', why: '800 ÷ 120 = 6.67, which rounds to 7. You left out beta: this basket moves only 0.9 times as much as the market, so you need to sell less.' },
        { id: 'tam', text: '8 contracts', why: '800 ÷ 100 = 8 is only right with the index at 1,000 points and a beta of 1. If you sell 8 contracts here, you’re likely to lose more the higher the market goes.' },
      ],
    },
    {
      id: 'b13-thua-chi-so',
      text: 'The index rose 25% this year and your [[trunglap|market-neutral]] portfolio made 6%. Your friends say you did far worse than someone who just bought and held. Which reply makes sense?',
      options: [
        { id: 'bo-chan', text: 'I should have dropped the short leg in January', why: 'In January you had no way of knowing the index would rise 25%. Dropping the short leg means predicting the market, which is exactly what you chose not to do.' },
        { id: 'hong', text: 'The strategy is broken, since it lost to the index in a strong year', why: 'This portfolio was built not to follow the index, so falling behind it in a strong year is normal.' },
        { id: 'thuoc', right: true, text: 'That’s the wrong benchmark: the 6% came from stock picking', why: 'The short leg canceled the market’s 25%, and the 6% left over is how much your basket beat the index by. With equally good picks in a year when the index fell 25%, you could expect to make something similar.' },
        { id: 'an-toan', text: 'A 6% gain proves this portfolio can’t lose money', why: 'A falling market no longer worries it, but it still loses whenever the basket does worse than the index. One good year says nothing about a year when you pick the wrong stocks.' },
      ],
    },
    {
      id: 'b13-gian-that',
      text: 'For five years, stocks A and B have moved closely together. Last week A announced it had lost a contract worth half its revenue, and it’s now down 20% while B hasn’t moved. Your [[giaodichcap|pair trading]] rule says buy A, sell B. What do you do?',
      options: [
        { id: 'vao', text: 'Take the trade, because the gap has never been this wide', why: 'A record gap is only worth buying when nothing explains it. Here there is a real reason, and it may keep this gap from ever closing.' },
        { id: 'gap-doi', text: 'Take it at double size, since the short leg in B protects you', why: 'The short leg only protects you when the whole market falls. If A alone keeps falling, being short B doesn’t save you anything.' },
        { id: 'dao', text: 'Do the reverse: sell A, buy B', why: 'The news is out and A has already fallen 20%. Doing the reverse is a bet that A has further to fall, which is a completely different rule, and you’ve never backtested it.' },
        { id: 'khoan', right: true, text: 'Stay out and check whether the two stocks are still alike', why: 'The rule assumes the two companies are alike. A has just lost half its revenue, so check that assumption again before you trust the gap to close.' },
      ],
    },
  ],
};
