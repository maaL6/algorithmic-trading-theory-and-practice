import { mang, nguyen, so, theo, trong } from '../kiem.js';

const dong = Array.from({ length: 9 }, (_, i) => `d${i}`);

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 12,
  kiemPhieu: (g) => trong(g, ['khong', 'mot', 'bon', 'nam']),
  kiemVan: theo({
    chang: (x) => nguyen(x, 1, 2), lech: (x) => so(x, 0, 85.5), dau: (x) => mang(x, (d) => trong(d, dong), 9), cham: (x) => x === true,
    ma: (x) => typeof x === 'string' && x.length < 20000, dat: (x) => x === true, truot: (x) => nguyen(x, 1, 3), ban: (x) => trong(x, ['chep', 'sua']),
  }),
  thuatNgu: {
    nhatkymay: ['Log', 'A file where a program records what it does, with the time of each entry. When something looks wrong, this is the first place to look.'],
    nhan: ['Kernel', 'The Python process running behind a Jupyter notebook. When you shut it down, the program stops and every variable in memory is lost.'],
  },
  tom: {
    y: 'New log lines tell you that a program is still running, not that its numbers are right. Compare each number with what could actually happen, and compare the position in the code with the position at the exchange.',
    choi: 'Find the lines in the book’s log that can’t be right, then fix three bugs in the code that keeps track of the position until all seven tests pass.',
  },
  cauHoi: [
    {
      id: 'b63-sma-500',
      text: 'Another algorithm uses a 500-tick [[sma|SMA]] on the VN30 contract. All day the price stayed within a 30-point range, but the [[nhatkymay|log]] has one tick where the SMA moves 0.40 points. What do you conclude?',
      options: [
        { id: 'khong-the', right: true, text: 'It can’t be right. One tick moves this SMA by 0.06 points at most', why: 'The new price and the one that drops out are at most 30 points apart, and 30 divided by 500 is 0.06. To move 0.40, they would have to be 200 points apart. Either the function or the data going into it is wrong.' },
        { id: 'ngan', text: 'That’s normal. 500 ticks is short, so the SMA jumps around', why: 'It’s four times shorter than a 2,000-tick SMA, so it can move four times as fast. On this day that still means 0.06 points at most. The SMA would have to cover only about 75 ticks to move 0.40.' },
        { id: 'tin-lon', text: 'A large order must have moved the price, and the SMA went with it', why: 'A large order can move the price, but the price stayed within 30 points all day. Even if it jumped the full 30 points in one tick, that jump would still be divided by 500.' },
        { id: 'lam-tron', text: 'It comes from rounding the numbers to two decimal places', why: 'Rounding can change the gap between two printed numbers by 0.01 at most. This move is 0.40, forty times as much.' },
      ],
    },
    {
      id: 'b63-doi-tham-so',
      text: 'Your algorithm is holding a losing [[vithe|position]]. You open the config file, change the stop-loss from 3 points to 2 and save. Five minutes later the loss is 2.6 points, and the position is still open. What is the most likely reason?',
      options: [
        { id: 'nhan-cu', right: true, text: 'It’s still using the 3 it read when it started', why: 'Saving a file doesn’t change variables that are already in memory. The book tells you to restart the kernel so that the program reads the new config (p. 240). Before you do that, check whether it will still know about the open position afterwards.' },
        { id: 'san', text: 'The exchange rejected the stop-loss order because you’re losing', why: 'The exchange doesn’t care whether you’re winning or losing. It just takes buy and sell orders. And if an order had been rejected, the log would show that one was sent.' },
        { id: 'sma', text: 'The price hasn’t crossed the SMA, so it isn’t allowed to close', why: 'The SMA is only used to open positions. While a position is open, the algorithm looks only at the take-profit and stop-loss levels, and it checks them on every tick.' },
        { id: 'cho', text: 'It’s waiting for the full 3 points and will use 2 from the next position on', why: 'It will indeed close at 3 points, but it will use 3 for the next position too. Until you restart, the 2 exists only in the file.' },
      ],
    },
    {
      id: 'b63-tat-nhan',
      text: 'It’s 14:10 and your algorithm is [[vitheban|short]] 1 contract. You have to leave, so you shut down the [[nhan|kernel]]. The screen shows KeyboardInterrupt, which the book describes as a successful stop. What happens to the position?',
      options: [
        { id: 'con', right: true, text: 'It’s still open with nobody watching it, and you have to close it yourself', why: 'Shutting down the kernel only stops the program. The code that closes positions at 14:29:50 is part of the program you just stopped, so it won’t run today. You have to close the position in your broker’s app.' },
        { id: 'atc', text: 'At 14:29:50 the algorithm will close it with an ATC order', why: 'That’s the job of the code on pp. 244–245, and that code is no longer running. No ATC order has been sent.' },
        { id: 'dong-ngay', text: 'It was closed when you shut down. That’s why it says the stop was successful', why: 'KeyboardInterrupt is just how Python reports that someone interrupted the program. No order was sent to the exchange at that moment.' },
        { id: 'cat-lo', text: 'It’s still open, but a 3-point stop-loss order is waiting at the exchange', why: 'The book’s code doesn’t place a stop-loss order in advance. It watches the price on every tick and only then sends an order, so when the program stops, your stop-loss is gone too.' },
      ],
    },
  ],
};
