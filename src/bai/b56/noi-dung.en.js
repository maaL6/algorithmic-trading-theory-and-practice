import { nguyen, theo, trong } from '../kiem.js';
import { DUNG, lenhHop } from './mo-phong.js';

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 12,
  kiemPhieu: (g) => trong(g, ['A', 'B', 'C', 'D']),
  // toi: step the replay has reached. ma: Python draft. dat: all tests passed. truot: failed runs, counted up to 3. cua: orders the learner’s bot sent that day. xem: bot on screen.
  kiemVan: theo({ toi: (x) => x === 0 || trong(x, DUNG), ma: (x) => typeof x === 'string' && x.length <= 8000, dat: (x) => x === true, truot: (x) => nguyen(x, 1, 3), cua: lenhHop, xem: (x) => trong(x, ['goc', 'b', 'ban']) }),
  tom: {
    y: 'When you learn to code, the programming mindset matters more than which language you pick. For a bot, that means always asking first: what if data is missing, the network drops or an order is rejected?',
    choi: 'Find the faulty line in an eighteen-line bot, watch it live through a whole day, then fix it in Python until all five tests pass.',
  },
  cauHoi: [
    {
      id: 'b56-dung-giay',
      text: 'Your bot has to sell everything before the close. It takes a step every few minutes, and the code says: if now == 14:29:00, close all positions. Today two steps in a row land at 14:28:58 and 14:31:10. What happens?',
      options: [
        { id: 'khong-dong', right: true, text: 'It closes nothing, and no error shows up anywhere', why: 'No step lands exactly on 14:29:00, so the condition is never true. Write it as “it’s past 14:29 and I still hold something, so close it,” and take steps more often in the last few minutes.' },
        { id: 'dong-tre', text: 'It closes two minutes late, on the 14:31:10 step', why: 'For that, the condition would have to say “from 14:29 onward.” With ==, a step has to land on that exact second.' },
        { id: 'bao-loi', text: 'Python raises an error because no step matches the time', why: 'Comparing two different values just gives False. That isn’t an error, which is why this kind of bug is so hard to spot in a trial run.' },
        { id: 'tu-cho', text: 'It waits until 14:29:00 and then closes', why: 'An if statement is checked once per step and doesn’t wait. If you want the bot to wait for a set time, you have to write that scheduling yourself.' },
      ],
    },
    {
      id: 'b56-nuot-loi',
      text: 'You’re worried the bot will crash mid-session, so you wrap the whole step function in a try, with an except that catches everything and just passes. Three weeks later the bot is still running all day but hasn’t placed a single order. What is the most likely reason?',
      options: [
        { id: 'an-loi', right: true, text: 'Every step fails, and pass has been hiding the errors', why: 'Maybe the exchange renamed a data field, and every step since then has died on its first line. Only catch the errors you know how to handle. Log the rest and alert whoever is on duty.' },
        { id: 'thi-truong', text: 'The market gave no signal in those three weeks', why: 'It’s possible, but three silent weeks would be very odd for a rule that usually trades a few times a day. You’d need a log to tell, and pass doesn’t write one.' },
        { id: 'bot-treo', text: 'The bot is stuck somewhere waiting for the network', why: 'A stuck bot is silent too, but it stays in one place. This one still goes through every step. It just ends up in the except each time.' },
        { id: 'het-nho', text: 'The price list grew so long that memory ran out', why: 'A few hundred prices a day for three weeks is fewer than ten thousand numbers. Any computer can hold that.' },
      ],
    },
    {
      id: 'b56-sau-tuan',
      text: 'You’re good at Python, you have a full-time job, and you have six weeks of evenings to learn something. The weakest part of your desk is checking orders against the account. What pays off most?',
      options: [
        { id: 'du-an', right: true, text: 'Write that order check for your own desk, due in six weeks', why: 'The goal is small, it has a deadline, and it’s exactly where your desk is weak. You also remember more when you read up on each problem as you hit it.' },
        { id: 'c-cong-cong', text: 'C++, because it shows better how a computer works', why: 'The book does say that some programming concepts come across better in C or C++, but learning them is a long-term investment. One more language won’t make your desk’s order checks any better in the next six weeks.' },
        { id: 'khoa-dai', text: 'A complete data science course first, then the work', why: 'A complete course usually takes longer than six weeks, and most of it has nothing to do with orders or accounts. After six weeks your desk would be just as weak there.' },
        { id: 'bai-tap', text: 'Three exercises a night on a coding practice site', why: 'That keeps your skills sharp. But those exercises always come with clean input and a network that never drops, and your weak spot is running for real.' },
      ],
    },
  ],
};
