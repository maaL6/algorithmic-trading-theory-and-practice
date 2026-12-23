import { mang, so, theo, trong } from '../kiem.js';

const LUAT = ['het', 'rong', 'hep', 'khong', 'tay'];
const muoi = (x, a, b) => so(x, a, b) && Math.abs(x * 10 - Math.round(x * 10)) < 1e-6;

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 9,
  kiemPhieu: (g) => trong(g, ['het', 'rong', 'hep', 'khong']),
  kiemVan: (p) => !Array.isArray(p) && Object.keys(p).length > 0 && theo({
    chon: (x) => mang(x, (v) => typeof v === 'boolean', 12), mo: (x) => trong(x, [1, 2]), thu: (x) => mang(x, (v) => trong(v, LUAT), 5),
    dang: (x) => trong(x, LUAT), san: (x) => x === -5 || muoi(x, -1, 5), tran: (x) => muoi(x, -1, 5),
  })(p) && (p.san === undefined) === (p.tran === undefined) && (p.san === undefined || p.san <= p.tran),
  tom: {
    y: 'Beta tells you how much your account moves when the whole market moves. When many algorithms share an account they easily end up on the same side, so you need an upper and a lower limit on beta.',
    choi: 'Accept or reject 12 signals just before a crash, then test different beta limits on 1,000 accounts.',
  },
  cauHoi: [
    {
      id: 'b47-tru-phai-sinh',
      text: 'You have 1 billion VND in capital. You hold 900 million in stocks with a [[beta|beta]] of 1, and you are short 4 VN30 [[hopdongtuonglai|futures contracts]] worth about 170 million each. What is the beta of the whole account, and what should you do?',
      options: [
        { id: 'khong-hai', right: true, text: 'About 0.2, so favor long signals and avoid new shorts', why: '(900 − 4 × 170) ÷ 1,000 = 0.22, which is under the lower limit of 0.5. When the market rises, your stocks gain, but the short position loses about three quarters of that gain.' },
        { id: 'mot-sau', text: 'About 1.6, so reject every long signal', why: 'You added the 680 million when you should have subtracted it. A short position makes money when the market falls, so it pulls beta down.' },
        { id: 'khong-chin', text: '0.9, which is in the good range, so do nothing', why: '0.9 is the beta of the stocks alone. The four short contracts, worth 680 million, also gain and lose with the market, so leaving them out gives you a completely wrong beta.' },
        { id: 'ban-them', text: 'About 0.2, so keep taking short signals, because a lower beta means less risk', why: 'Short just two more contracts and beta turns negative. From then on you lose money when the market rises, so the risk is still there and has only changed direction.' },
      ],
    },
    {
      id: 'b47-hai-tin-hieu',
      text: 'Your account has a beta of 1.9. Two [[tinhieu|signals]] arrive at the same time, one long and one short. Both have a 55% chance of winning, with the same gain and the same loss. You only have enough money for one. Which do you take?',
      options: [
        { id: 'ban', right: true, text: 'The short, because the odds are equal and it lowers beta', why: 'When two trades are equally good, look at which one fits better with what you already hold. The short still has its 55% chance of winning, and it also cuts your loss if the market crashes.' },
        { id: 'mua', text: 'The long, because the market always goes up in the long run', why: 'That is a good reason to keep beta positive, at around 1. It isn’t a good enough reason to push it from 1.9 to 2.1, because a crash would then hurt you even more.' },
        { id: 'nao-cung', text: 'Either one, because the odds of winning are the same', why: 'On their own, the two trades are equal. But your beta is already 1.9, so in a crash the long would add to your loss while the short would reduce it.' },
        { id: 'khong', text: 'Neither, and wait for beta to drift back to 1', why: 'Beta only changes when your positions change. This short signal has a positive expected profit, so taking it brings beta down at no cost to you.' },
      ],
    },
    {
      id: 'b47-chua-alpha',
      text: 'Your system has a beta of 1. This year the market gained 12% and your system made 9%. You are thinking of raising the upper limit on beta to 2 to make more. Should you?',
      options: [
        { id: 'chua', right: true, text: 'Not yet, because the system has no alpha', why: 'With a beta of 1, the market alone would have given you 12%, and yet the system made only 9%. Its own contribution is minus 3 percentage points, and a higher beta does nothing to fix that.' },
        { id: 'nen', text: 'Yes, because the system is profitable this year', why: 'You made that 9% because the market went up. In a year when the market falls 12%, a beta of 2 loses you about 24%, plus whatever the negative alpha costs.' },
        { id: 'len', text: 'Yes, because a beta of 2 would have made 24%', why: 'You can only count on that 24% if you know in advance that the market will rise. You also have to pay interest to get to a beta of 2, and when the market falls 12% you lose about 24%.' },
        { id: 'khong', text: 'No, bring beta down to 0 right away', why: 'With a beta of 0 you give up what the market earns for you, and all you have left is alpha, which is negative for this system.' },
      ],
    },
  ],
};
