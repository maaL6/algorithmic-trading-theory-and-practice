import { mang, nguyen, so, theo, trong } from '../kiem.js';

const chot = theo({ vong: (x) => trong(x, [0, 5, 20]), lo: (x) => trong(x, [0, 0.02, 0.03, 0.05]) });
const laChot = (x) => x !== null && typeof x === 'object' && 'vong' in x && 'lo' in x && chot(x);

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 9,
  kiemPhieu: (g) => nguyen(g, 1, 120),
  kiemVan: theo({
    luot: (x) => nguyen(x, 1, 9999), che: (x) => trong(x, ['that', 'buoc']), oan: (x) => x === null || so(x, 0, 60),
    dung: (x) => x === null || (theo({ luot: (y) => nguyen(y, 1, 9999), t: (y) => so(y, 0, 200), giay: (y) => so(y, 0, 60) })(x) && 'giay' in x && 't' in x && 'luot' in x),
    cu: (x) => mang(x, (y) => so(y, 0, 60), 50),
    chot: laChot, chay2: (x) => x === null || (laChot(x)),
  }),
  tom: {
    y: 'You can’t avoid every bug, but a bug in the code that places orders can wipe out most of an account in minutes. A person watching the screen is too slow, so the system needs limits that lock it automatically.',
    choi: 'Watch an algorithm that is about to break and stop it as fast as you can. Then set an order limit and a loss limit, and see how the system locks itself.',
  },
  cauHoi: [
    {
      id: 'b03-lenh-dang-cho',
      text: 'Your system sends a sell order to [[movithe|close]] the 1 contract it holds. The exchange hasn’t confirmed the fill yet. Two seconds later a new price arrives, the system sees it still holds the contract and sends another sell order, and so on. Where do you fix it?',
      options: [
        { id: 'xem-cho', right: true, text: 'Before sending, check whether you already have an order waiting', why: 'The system looks at the contracts it holds and forgets the order it has already sent. Count the waiting orders too, and it won’t send a second one. Missing this check is an easy way to end up in a loop.' },
        { id: 'doc-cham', text: 'Make the system read prices less often, once every 10 seconds', why: 'Reading less often only slows the extra orders down. If the exchange takes 11 seconds to confirm, the bug is back.' },
        { id: 'thi-truong', text: 'Use market orders so that they always fill at once', why: 'Faster fills make the bug rarer, but a network delay can still hold up the confirmation. You’d be hiding the bug, and market orders often fill at worse prices too.' },
        { id: 'mua-lai', text: 'Let it oversell and buy the same number back at the end of the day', why: 'Sell 5 times too many and you’re short 5 contracts. That is a bet on falling prices your rule never asked for, and only luck decides how the day ends.' },
      ],
    },
    {
      id: 'b03-bon-thuat-toan',
      text: 'You run four algorithms on the same VN30 contract. At 14:25 all four sell everything they hold with [[lenhthitruong|market orders]]. Tested one at a time, each was filled within 0.2 points of the price it saw. What is likely to happen on the day they all run together?',
      options: [
        { id: 'an-lan', right: true, text: 'The four sell orders pile up, and fills are off by more than 0.2 points', why: 'Only so many buyers are waiting at a good price. The first order uses them up, and the other three have to sell to people who pay less. You’d never see this by testing them one at a time.' },
        { id: 'bu-tru', text: 'Risk goes down, because the four algorithms offset each other', why: 'They only offset each other when they trade in opposite directions. At 14:25 all four sell the same thing, so in effect it’s one order four times the size.' },
        { id: 'nhu-thu', text: 'Still 0.2 points, because each order is the same size as before', why: 'Each order is the same size, but together they are four times as big within the same second. The buyers on the other side have to absorb the total.' },
        { id: 'toc-do', text: 'The fourth order comes too late to fill, so you should rewrite it in C', why: 'A market order almost always gets filled. The question is at what price. Sending it faster doesn’t bring in any more buyers.' },
      ],
    },
    {
      id: 'b03-dua-ma-moi',
      text: 'Tonight you finished fixing the function that places orders, and every unit test passes. The system runs on two servers. How do you put the new version to work tomorrow morning?',
      options: [
        { id: 'mot-hd', right: true, text: 'Update both servers, trade 1 contract, and turn on the limits', why: 'Order bugs often show up only against the real exchange. A small size and automatic limits keep the damage small. Updating every server means you never have two versions of the code running at once.' },
        { id: 'mot-may', text: 'Update one server and let the old version run alongside on the other', why: 'It sounds like a backup. But two versions of the code reading the same order in two different ways is what happened at Knight Capital, where one server never got the update.' },
        { id: 'du-khoi', text: 'Trade at full size right away, since every unit test passes', why: 'Unit tests only catch the bugs you thought of. If one is left, trading at full size is the most expensive way to find it.' },
        { id: 'nguoi-canh', text: 'Trade at full size and have someone watch it all morning', why: 'A person needs a few seconds to notice and a few more to hit stop. When orders are looping, those seconds already cost money, and nobody can stare at a screen for three hours.' },
      ],
    },
  ],
};
