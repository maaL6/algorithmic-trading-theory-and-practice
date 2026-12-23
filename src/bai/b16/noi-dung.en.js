import { mang, nguyen, theo, trong } from '../kiem.js';

// Question and option ids must match noi-dung.js: saved progress and the review schedule look them up by id.
export default {
  phut: 11,
  kiemPhieu: (g) => nguyen(g, 0, 100),
  kiemVan: theo({
    tra: (x) => nguyen(x, 21000, 49000) && x % 500 === 0,
    chon: (x) => mang(x, (c) => trong(c, ['mua', 'bo']), 6),
    lan: (x) => nguyen(x, 1, 2000),
    den: (x) => nguyen(x, 5, 30),
    ngay: (x) => x === 'khong' || nguyen(x, 5, 30),
  }),
  tom: {
    y: 'An event-driven strategy trades around a major event, such as one company buying another, when you believe the market has misjudged it. The most common way to lose is to misjudge the event’s impact yourself.',
    choi: 'Name your price for a takeover, buy or skip six other deals, then decide when to buy NSC stock after the war news of 2022.',
  },
  cauHoi: [
    {
      id: 'b16-ngam-tin',
      text: 'Someone has offered to buy Company C at 30,000 VND a share. The stock was at 22,000 before the news and is at 29,500 today. If the deal falls through, it goes back to 22,000. Roughly what chance of success is the market pricing in?',
      options: [
        { id: 'p50', text: '50%, because there are only two outcomes', why: 'Two possible outcomes don’t have to be equally likely. If the market believed 50%, the price would be about 26,000.' },
        { id: 'p94', right: true, text: 'About 94%', why: '(29,500 − 22,000) ÷ (30,000 − 22,000) = 93.75%. It only makes sense to buy if you have a reason to think the real chance is higher than that.' },
        { id: 'p98', text: 'About 98%', why: '29,500 ÷ 30,000 = 98.3%, but that division leaves out the price if the deal fails. Compare how far the price has come with the whole distance from 22,000 to 30,000.' },
        { id: 'p100', text: '100%, because the company has officially announced it', why: 'If everyone were certain, the price would be almost exactly 30,000. The missing 500 VND is what you get paid for taking the risk that the deal fails.' },
      ],
    },
    {
      id: 'b16-bao',
      text: 'A big storm is heading for a coffee-growing region. You want to buy stock in a fertilizer company because “agriculture is about to get volatile.” What is the first thing wrong with this idea?',
      options: [
        { id: 'bieu-do', text: 'You haven’t looked at the company’s price chart', why: 'An event-driven trade depends on how the event changes the company’s profits. A nice chart can’t make up for a missing reason.' },
        { id: 'cham', text: 'It’s too late. You had to buy before the storm was in the news', why: 'It may well be too late, but the idea has an earlier problem: you don’t know whether the storm helps this company or hurts it.' },
        { id: 'thien-tai', text: 'Natural disasters aren’t events you can trade on', why: 'The book does include them in this strategy (p. 49). The type of event is fine. What’s missing is the link to profits.' },
        { id: 'chuoi', right: true, text: 'You can’t say how the storm would make this company more money', why: 'After a lost harvest, farmers may buy less fertilizer, which is the opposite of what you expect. You need to be able to write down every step from the storm to the company’s profits.' },
      ],
    },
    {
      id: 'b16-nsc-vi-dau',
      text: 'NSC jumped soon after the war broke out. To find out whether the war was the reason, what should you look at first?',
      options: [
        { id: 'cung-nganh', right: true, text: 'Other companies in the industry, and any news about NSC itself', why: 'If the whole industry rose, the war is a reasonable explanation. If only NSC rose, and it had just published its earnings or announced a dividend, the reason may be there.' },
        { id: 'thoi-gian', text: 'Nothing. If it rose right after the news, the news did it', why: 'There are dozens of news stories every week. Two things happening close together doesn’t mean one caused the other. Even the book only says the rise “may have partially reflected” the war (p. 50).' },
        { id: 'chart', text: 'How many NSC shares were traded that day', why: 'Volume tells you that many people were buying and selling. It doesn’t tell you why they did it.' },
        { id: 'lua-mi', text: 'Whether the world price of wheat rose at the same time', why: 'That’s worth checking, but it isn’t enough. NSC sells seeds inside Vietnam, so more expensive wheat may not add to its profits. Comparing it with others in the industry shows how much of the rise was NSC’s own.' },
      ],
    },
  ],
};
