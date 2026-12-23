import { nguyen, theo, trong } from '../kiem.js';
import { SAN } from './mo-phong.js';

const bat = (x) => typeof x === 'boolean';

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 6,
  kiemPhieu: (g) => trong(g, ['dong', 'dao', 'giu', 'cho']),
  // thuoc: showing the book's scale; daThuoc, daChay: both buttons under the first chart pressed; buoc: checks done; lenh: decision; luc: checks done when deciding; san: billions traded on the whole exchange.
  kiemVan: theo({ thuoc: bat, daThuoc: bat, daChay: bat, buoc: (x) => nguyen(x, 0, 3), lenh: (x) => trong(x, [null, 'mua', 'ngoai', 'ban']), luc: (x) => nguyen(x, 0, 3), san: (x) => trong(x, SAN) }),
  tom: {
    y: 'A foreign trading number only matters when it is large compared with the whole market. To read it properly, take out put-through trades, compare what is left with everything traded on the exchange, and add the futures side.',
    choi: 'Put a sudden drop in foreign buying on the book’s scale, then check a net-buying headline before you go long, go short or stay out.',
  },
  cauHoi: [
    {
      id: 'b59-phien-vang',
      text: 'It’s a quiet day and the whole exchange trades only 10,000 billion VND. [[khoingoai|Foreign investors]] are [[muarong|net buyers]] of 150 billion VND of VN30 stocks, with put-through trades already taken out. In the book’s table in VND, 100–200 billion is a weak trend. In the percentage table, 0.8–2% of the exchange is a good short-term trend. How do you rate the day?',
      options: [
        { id: 'tot', right: true, text: 'Good short-term trend: 150 billion is 1.5% of the exchange', why: '150 ÷ 10,000 = 1.5%. The table in VND only agrees with the percentage table when the exchange trades about 25,000 billion a day. When the market shrinks, the same money counts for more.' },
        { id: 'yeu', text: 'Weak trend: money should be measured in money, there’s no need for percentages', why: 'VND thresholds are easy to read, but the 200 billion mark was set for a market two and a half times the size of today’s.' },
        { id: 'cho-khop', text: 'No rating yet. Wait for a day when the two tables agree', why: 'The tables drift apart whenever the size of the market changes. If you wait for them to agree, you’re waiting for the market to go back to the size it had when the book was written.' },
        { id: 'rat-manh', text: 'Very strong trend: 150 out of 10,000 is 15%', why: '150 ÷ 10,000 is 1.5%. One misplaced decimal point moves you up two levels in the table.' },
      ],
    },
    {
      id: 'b59-hai-cho',
      text: 'VN30 is at 1,600 points, and each point is worth 100,000 VND. Foreign investors are net sellers of 240 billion VND of VN30 stocks. At the same time they are net buyers of 4,500 VN30 [[hopdongtuonglai|futures contracts]]. Add the two markets together. Which way are they leaning?',
      options: [
        { id: 'mua-3000', right: true, text: 'Net buyers of about 3,000 contracts', why: 'One contract is worth 1,600 × 100,000 = 160 million VND, so 240 billion of stocks equals 1,500 contracts sold. 4,500 − 1,500 leaves 3,000 bought.' },
        { id: 'ban', text: 'Net sellers, because only stocks take real money to buy', why: 'The 4,500 contracts are worth 720 billion VND of stocks, three times what they sold. Skip the futures and you skip the bigger half.' },
        { id: 'mua-4260', text: 'Net buyers of about 4,260 contracts', why: 'That’s 4,500 minus 240, which takes billions of VND away from a number of contracts. Turn the 240 billion into contracts first, then subtract.' },
        { id: 'khong-cong', text: 'You can’t add them, one is money and the other is contracts', why: 'You can convert them. Divide the value of the stocks by the value of one contract and both sides are in the same unit.' },
      ],
    },
    {
      id: 'b59-tin-ban-rong',
      text: 'A headline says: “Foreign investors sell a net 760 billion VND of VN30 stocks, the most this month.” Break it down and −800 billion is a single [[thoathuan|put-through trade]], one foreign fund selling privately to a local fund. Everything matched on the exchange adds up to +40 billion. The whole exchange traded 20,000 billion. Your algorithm is long one contract. What do you do?',
      options: [
        { id: 'yen', right: true, text: 'Let the algorithm run as usual. Today there’s no signal', why: 'Take out the put-through trade and you have +40 billion, or 0.2% of the exchange. Two funds passing shares at a price they agreed on in private tell you nothing about who wants to buy or sell on the exchange.' },
        { id: 'dong', text: 'Close the long. After the heaviest selling of the month, stay clear', why: 'The headline has the number right, but all of the net selling comes from one private deal between two funds.' },
        { id: 'mua-them', text: 'Go long one more contract, since the matched orders are positive', why: 'They are positive, but only by 40 billion, or 0.2% of the exchange. The book sees no clear trend below 50 billion.' },
        { id: 'xoa', text: 'Delete the day from your data, since a put-through trade got mixed in', why: 'Once you can separate the two parts, only the put-through trade has to go. The 40 billion of matched orders is still good data, and it tells you nothing much happened today.' },
      ],
    },
  ],
};
