import { banGhi, mang, nguyen, theo, trong } from '../kiem.js';
import { CACH, NGHI, TRA_LOI, VIEC } from './mo-phong.js';

const xep = (x) => banGhi(x, (k) => TRA_LOI.some((t) => t.id === k), (v) => VIEC.some((w) => w.id === v));
const muc = (x) => nguyen(x, 0, NGHI.length - 1);

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 9,
  kiemPhieu: (g) => trong(g, ['gui-lai', 'hoi', 'thoi', 'huy-gui']),
  kiemVan: theo({ cach: (x) => x in CACH, xep, chay: xep, lan: (x) => nguyen(x, 0, 9999), nghi: muc, thu: (x) => mang(x, muc, NGHI.length) && new Set(x).size === x.length, day: (x) => typeof x === 'boolean' }),
  tom: {
    y: 'When an order times out, you don’t know whether it got there, so you ask before you send anything else. A REST API answers only when you ask. A FIX API sends you data as soon as it changes.',
    choi: 'Decide what your program does after an order times out, test it on 1,000 timeouts, then find a way to follow 30 stocks without hitting the API rate limit.',
  },
  thuatNgu: {
    matudat: ['Request ID', 'A code your program gives each order before sending it. Later you can ask about that code to find out whether the order got there.'],
    rest: ['REST', 'A style of API where you only get an answer when you ask, like opening a web page. If you don’t ask, you won’t know the price has changed.'],
    fix: ['FIX', 'The securities industry’s own messaging standard. The connection stays open, and new data is sent to you as soon as there is any.'],
  },
  cauHoi: [
    {
      id: 'b29-tong-tai-san',
      text: 'Once a day, at 15:30, your program needs to read the total value of your account and save it. How should it get that number?',
      options: [
        { id: 'hoi', right: true, text: 'Call the API once and get one answer back', why: 'For one number a day, one call is enough. There’s little code to break, and if the call fails you can safely repeat it, because you’re only reading.' },
        { id: 'day', text: 'Open a streaming connection so the number is always fresh', why: 'You’d keep a connection alive all day, worry about it dropping and write the code to reconnect, all for one number in the afternoon. Streaming earns its keep when the data changes constantly.' },
        { id: 'nhanh', text: 'Use whichever type is faster, because trading needs speed', why: 'The market is closed at 15:30. If the number arrives two seconds later, nothing changes.' },
        { id: 'day-hoi', text: 'Ask every second from 15:29 until the number changes', why: 'Ten minutes of waiting costs 600 calls, for a number you could get with one call at 15:30. Constant asking only makes sense for data that changes by the second.' },
      ],
    },
    {
      id: 'b29-chon-cong-ty',
      text: 'You’re about to write your first algorithm. Broker A has the lowest fees, but its API documentation doesn’t say how to look up an order by [[matudat|request ID]]. Broker B charges more, but its documentation is complete and it has a free test environment. Which one do you pick?',
      options: [
        { id: 'b', right: true, text: 'Broker B', why: 'If you can’t look an order up, your program has to guess after every timeout. A beginner needs a stable API and good support more than low fees (p. 95). On your first few dozen orders the fees won’t add up to much anyway.' },
        { id: 'a', text: 'Broker A, because lower fees mean more profit', why: 'Fees become a big deal when you trade large volumes. While you’re still learning, one order sent twice can cost you as much as a month of fees.' },
        { id: 'a-tu-do', text: 'Broker A, and write your own check for lost orders', why: 'Check against what? If you can’t ask about an order, all you can do is compare by hand with your account statement at the end of the day, after the damage is done.' },
      ],
    },
    {
      id: 'b29-khoa',
      text: 'You push your code to a public repo to get some feedback. Ten minutes later you remember that it contains the [[khoaapi|API key]] of your real account. What do you do first?',
      options: [
        { id: 'huy', right: true, text: 'Revoke the key at your broker and create a new one', why: 'Ten minutes is plenty for the bots that scan public repos for keys. Treat a leaked key as one somebody else already has. Revoke it first, then clean up the repo.' },
        { id: 'xoa-dong', text: 'Delete the line with the key and push again', why: 'The old version is still in the commit history, where anyone can open it. Meanwhile the key can still place orders.' },
        { id: 'rieng', text: 'Switch the repo to private right away', why: 'That keeps new visitors out, but anyone who copied it in the last ten minutes still has the key. It’s worth doing, just not first.' },
        { id: 'cho', text: 'Check the account for strange orders, and relax if there are none', why: 'No strange orders yet doesn’t mean nobody has the key. By the time you see one, the money is gone.' },
      ],
    },
  ],
};
