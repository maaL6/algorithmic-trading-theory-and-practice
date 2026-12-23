import { nguyen, so, theo, trong } from '../kiem.js';

const VON = [2, 3.75, 5, 7.5];

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 9,
  kiemPhieu: (g) => g !== null && typeof g === 'object' && trong(g.von, VON) && nguyen(g.can, 0, 100),
  kiemVan: theo({
    doi: (x) => nguyen(x, 0, 999), nam: (x) => nguyen(x, 0, 20), van: (x) => typeof x === 'boolean', von: (x) => so(x, 1, 20), thay: (x) => typeof x === 'boolean',
    chi: (x) => so(x, 10, 60), lai: (x) => so(x, 5, 25), dao: (x) => so(x, 0, 30), he: (x) => so(x, 0.5, 2), nguoi: (x) => trong(x, ['sach', 'nay']),
  }),
  tom: {
    y: 'Trading algorithms for a living takes capital, financial knowledge, programming skills and four other things. The capital you get from the book’s formula is a bare minimum, because some years will lose money.',
    choi: 'Choose how much money to quit your job with, play through 20 years one at a time, then find the amount where only 5 out of 100 people run out.',
  },
  cauHoi: [
    {
      id: 'b55-muoi-lam-trieu',
      text: 'A friend spends 15 million VND a month and believes he can make 12% a year on average, with inflation at 4%. He asks how much capital he needs to live off trading. What do you tell him?',
      options: [
        { id: 'san', right: true, text: 'At least 2.25 billion VND, plus a reserve on top', why: '15 million a month is 0.18 billion a year, and 0.18 ÷ (12% − 4%) = 2.25 billion VND. That division assumes a return of exactly 12% every year, so it’s a bare minimum. A few losing years early on and it’s not enough.' },
        { id: 'mot-ruoi', text: '1.5 billion VND, because 12% of that is exactly 180 million', why: 'That works in the first year. In the second, prices are 4% higher and the capital hasn’t grown, so he has to dip into it, a little at first and more every year.' },
        { id: 'an-toan', text: '2.25 billion VND is safe, since the formula already covers inflation', why: 'It covers inflation, but it leaves out the losing years. An average of 12% can include a year at −15%, and he still has to take out his living costs that year.' },
        { id: 'chin-tram', text: '900 million VND, with leverage to make up the rest', why: 'Leverage multiplies losses as well as profits, so his results swing harder and he is likely to run out sooner. The book’s formula has no leverage in it.' },
      ],
    },
    {
      id: 'b55-luong-thang',
      text: 'Your algorithm returns 15% a year on average with a [[sharpe|Sharpe ratio]] of 1. Your family asks, “So you’ll bring home 25 million VND every month?” Which answer is closest to the truth?',
      options: [
        { id: 'khong-deu', right: true, text: 'No. About 4 months in 10 will lose money', why: 'A yearly Sharpe ratio of 1 is only about 0.29 for a single month, which gives a nearly 39% chance of a losing month. Your living costs have to come from a reserve you’ve set aside, because you can’t count on a profit every month.' },
        { id: 'deu', text: 'Yes. 15% a year is more than 1% a month', why: 'That 1% is an average over a great many months. Any single month may be +6% or −4%, and it’s close to random.' },
        { id: 'thang-lo', text: 'Yes. When one month loses, the next one makes up for it', why: 'Next month’s result doesn’t depend on whether this month won or lost. You can lose three months in a row while the algorithm works exactly as it did in the backtest.' },
        { id: 'hong', text: 'No, and one losing month means it’s time to stop the algorithm', why: 'The first half is right and the second half is wrong. Nearly 4 months in 10 lose money, so you’d be stopping the algorithm within a few months over something perfectly normal.' },
      ],
    },
    {
      id: 'b55-nam-tram-trieu',
      text: 'You’re fluent in Python, weak on finance, and have 500 million VND and a steady job. You want to become an algorithmic trader. What is the most sensible next step?',
      options: [
        { id: 'giu-viec', right: true, text: 'Keep the job, run a small desk and team up with someone who knows finance', why: 'Your salary pays the bills, so nothing drains your capital, and you get time to prove you can make money in the long run. Teaming up fills the gap faster than learning everything yourself, which is also the book’s conclusion (p. 210).' },
        { id: 'nghi', text: 'Quit, so you can put all your time into research', why: 'At 25 million VND a month, 500 million is gone in less than two years, maybe before you even know whether the algorithm makes money.' },
        { id: 'vay', text: 'Borrow enough to reach 3.75 billion VND, then quit', why: 'The 3.75 billion formula has no room for loan interest. If the money is borrowed, you pay interest every year and have far less left to live on.' },
        { id: 'hoc-het', text: 'Learn finance and server management first, and only then start', why: 'Without a small desk to try things on, it’s hard to know what you’re missing. Algorithms also lose their edge over time, so there will always be something left to learn.' },
      ],
    },
  ],
};
