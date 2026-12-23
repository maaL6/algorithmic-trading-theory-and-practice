import { banGhi, mang, so, theo, trong } from '../kiem.js';

const MA = ['nui', 'bien', 'rung', 'may', 'gio', 'sao'], DAU = ['dat', 'thang', 'von', 'gtgd', 'kl', 'fol', 'pe'];
const luc = (x) => trong(x, ['som', 'baocao', 'congbo', 'cungquy']);

// Question and option ids must match noi-dung.js: saved progress and the review schedule look them up by id.
export default {
  phut: 10,
  kiemPhieu: luc,
  kiemVan: theo({ dau: (x) => banGhi(x, (k) => trong(k, MA), (v) => trong(v, DAU)), nop: (x) => x === true, lan: (x) => mang(x, luc, 4), g: (x) => so(x, 0.1, 0.9), ho: (x) => trong(x, ['co', 'khong']), xemHo: (x) => trong(x, ['co', 'khong']) }),
  tom: {
    y: 'Index funds must publish their rebalancing rules, so anyone who can work out the next list can buy before the fund does. Go in early and the price is low but you may have the wrong stock. Wait until you’re sure and part of the rise is already gone.',
    choi: 'Screen six stocks against the index rules, choose when to buy ahead of the fund, then decide whether to hedge with VN30 futures.',
  },
  cauHoi: [
    {
      id: 'b19-ma-cu',
      text: 'Stock K is already in the index. This period it trades 9 billion VND and 130,000 shares a day, its [[roomngoai|foreign room]] is 82% filled, and its [[pe|P/E]] is 33 against an average of 12. It meets all the other conditions. You own K and plan to sell early, because you’re afraid the fund will have to dump it. Under the 2022 rules in the book, will K be removed?',
      options: [
        { id: 'o-lai', right: true, text: 'No, K meets every limit for a stock already in the index', why: 'A stock already in the index needs 8 billion VND and 100,000 shares a day, 80% of its foreign room filled, and a P/E of at most 3 × 12 = 36. K passes all four. You’d be selling to avoid something that isn’t going to happen.' },
        { id: 'thanh-khoan', text: 'Yes, it trades less than 10 billion VND and 200,000 shares a day', why: 'Those are the limits for new stocks. A stock already in the index gets easier ones, so make sure you’re reading the right column.' },
        { id: 'pe', text: 'Yes, a P/E of 33 is more than twice the average', why: 'The limit of twice the average is for new stocks. For a stock already in the index it’s three times, which is 36.' },
        { id: 'mot-hai', text: 'Yes, because K only just clears the limit on several rows', why: 'A narrow pass is a good reason to check again once the final numbers are in. But the rules only know pass and fail, and on these numbers K passes.' },
      ],
    },
    {
      id: 'b19-beta',
      text: 'You buy 1 billion VND of a stock ahead of the fund. Its [[beta|beta]] is 1.3. To [[phongho|hedge]], you short exactly 1 billion VND of VN30 futures. Then the market falls 8%. Counting only the part that comes from the market, how do you end up?',
      options: [
        { id: 'lo-24', right: true, text: 'Down about 24 million VND', why: 'The market drags the stock down 1.3 × 8% = 10.4%, or 104 million VND, and the futures only give back 80 million. To cover all of it, you’d have to short 1.3 billion.' },
        { id: 'khong', text: 'Even, because both sides are the same size', why: 'Equal amounts only cancel out when beta is 1. This stock reacts more strongly than the market, so it falls by more than the futures can make up.' },
        { id: 'lo-80', text: 'Down about 80 million VND', why: 'That’s what you’d lose on a portfolio with a beta of 1 and no hedge. Here the futures gave you 80 million back.' },
        { id: 'lai-24', text: 'Up about 24 million VND, because the short side gains when prices fall', why: 'The short side did gain, 80 million VND. But a stock with a beta of 1.3 loses 104 million.' },
      ],
    },
    {
      id: 'b19-lo-tin',
      text: 'You worked out that stock H is about to be added, but you haven’t bought it yet. Now a big forum has posted exactly your list, and H is up 4% this week. In past rebalances, an added stock rose about 5% in total. What do you do?',
      options: [
        { id: 'tinh-lai', right: true, text: 'Work out what’s left after costs, and probably skip it', why: 'About 1% of the rise is left, minus 0.35% in taxes and fees, and you’d still be exposed to a wrong forecast and a falling market. This strategy pays you for knowing before other people do.' },
        { id: 'mua-them', text: 'Buy more than planned, now that others agree with you', why: 'It’s reassuring that others see the same thing. They are also the reason the price has already covered most of the distance.' },
        { id: 'giu-ke-hoach', text: 'Stick to the plan, since the fund’s rules haven’t changed', why: 'The fund will still buy, and your forecast is still right. What has changed is the price you’d have to pay.' },
        { id: 'cho-quy', text: 'Wait for the day the fund buys, then buy alongside it to be safe', why: 'That’s usually the day the price is at its highest. It tends to drift back down once the fund has finished.' },
      ],
    },
  ],
};
