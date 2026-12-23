import { mang, nguyen, theo, trong } from '../kiem.js';
import { TEP, VIEC } from './mo-phong.js';

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 8,
  kiemPhieu: (g) => trong(g, ['ca', 'bo-secret', 'tu-xoa', 'mau']),
  kiemVan: theo({
    chang: (x) => nguyen(x, 1, 3), viec: (x) => mang(x, (k) => typeof k === 'string' && Object.hasOwn(VIEC, k), 7),
    gui: (x) => mang(x, (k) => trong(k, TEP.map((d) => d.id)), 9), cham: (x) => typeof x === 'boolean', lan: (x) => nguyen(x, 0, 999),
  }),
  tom: {
    y: 'Anyone holding an API key that can place orders can cost you money without withdrawing a thing. Keep your keys out of the parameter file, and give each program only the access it needs.',
    choi: 'Decide what to send when a freelancer asks for your config file, deal with what happens next, then redo the file so it’s safe to share.',
  },
  thuatNgu: {
    otp: ['OTP', 'One-time password. Your broker sends it to your phone or shows it in its app, and it stops working after a few dozen seconds.'],
  },
  cauHoi: [
    {
      id: 'b62-chi-can-gia',
      text: 'This month you are only [[kiemthu|backtesting]] on the last three years of prices. A program downloads new prices every night. What should its API key be allowed to do?',
      options: [
        { id: 'chi-gia', right: true, text: 'Download prices, with a key of its own', why: 'If a key that can only download prices leaks, someone else can download prices, and your money isn’t touched. A key of its own is also easy to revoke, because no other program depends on it.' },
        { id: 'ca-hai', text: 'Place orders too, so you won’t have to change the code later', why: 'That opens the door months before you need it. Changing the code takes minutes. If a key that can place orders leaks, you lose real money.' },
        { id: 'chung', text: 'Whatever the live system’s key allows. Sharing one key is simpler', why: 'When two programs share a key, a leak in either one exposes both. And when you have to revoke it, the live system loses its connection while it’s holding a position.' },
        { id: 'giao-dich', text: 'Trading only, since prices come from trades', why: 'The trading side is for placing orders and looking at your own account. Past and live prices are both on the data side.' },
      ],
    },
    {
      id: 'b62-dan-khoa',
      text: 'A service offers to run your bot for you. It asks you to paste your API secret and an OTP into its website, whose address starts with http. “We can’t withdraw your money,” they say, “so there’s nothing to worry about.” What should worry you most?',
      options: [
        { id: 'trao-quyen', right: true, text: 'They can place orders for you, and your key travels unencrypted', why: 'They don’t need to withdraw anything. If your account buys high and sells low against another account of theirs, the money is already gone. On an http page, anyone listening in on the connection can read your key as well.' },
        { id: 'cham', text: 'Orders pass through their server, so they reach the exchange a few hundred milliseconds late', why: 'They would be slower, and you’d pay a little more slippage. Someone else being able to trade on your account is a far bigger problem.' },
        { id: 'khong-sao', text: 'Nothing. Withdrawals can only go to an account in your name', why: 'That’s true of withdrawals, but it isn’t the only way to lose money. Every trade at a bad price moves some of yours to whoever is on the other side.' },
        { id: 'phi', text: 'They could be hiding a fee in every trade', why: 'They could, and it’s worth asking. But a fee shows up on your account statement. Someone who can place your orders can do much worse than that.' },
      ],
    },
    {
      id: 'b62-nghi-viec',
      text: 'A colleague has just left the company. He used to run tests on his own laptop with the desk’s API key. The order history looks normal, and the desk’s system is trading with that same key right now. What do you do?',
      options: [
        { id: 'thay', right: true, text: 'Create a new key, switch the system over, then revoke the old one', why: 'If the new key is in place before the old one goes, the system never loses its connection, and the copy on his laptop becomes useless. Once nobody needs a key, revoke it, even if the person holding it is perfectly honest.' },
        { id: 'xin-xoa', text: 'Ask him to delete the file. You know him and trust him', why: 'He may well delete it. But what about his backups, his trash folder, or the laptop when he sells it? You can trust him and still not know where the key is.' },
        { id: 'theo-doi', text: 'Watch the order history for another month and revoke the key if anything looks odd', why: 'By the time you see an odd order, the money is gone. Replacing a key takes a few minutes, and you don’t need proof first.' },
        { id: 'xoa-ngay', text: 'Revoke the key right now and create a new one after the market closes', why: 'The system is running on that key. Revoke it first and the system drops out in the middle of the session, with nobody to close its open position. You only revoke at once when somebody is already misusing the key.' },
      ],
    },
  ],
};
