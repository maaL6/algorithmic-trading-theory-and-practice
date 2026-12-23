import { mang, nguyen, theo, trong } from '../kiem.js';
import { E_BOT, PHIEN, SO_MO } from './mo-phong.js';

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 9,
  kiemPhieu: (g) => trong(g, ['ban', 'nua', 'cho', 'mua']),
  // hd: the three decisions after the guess. q, e: chance the news is true and how far the price had fallen when the bot sold. thay: price drops already solved.
  // doan: guess for the 20 new days. n: how many models in the contest on screen.
  kiemVan: theo({
    hd: (x) => typeof x === 'string' && /^[gd]{0,3}$/.test(x), q: (x) => nguyen(x, 0, 100), e: (x) => trong(x, E_BOT),
    thay: (x) => mang(x, (k) => trong(k, E_BOT), 3), doan: (x) => nguyen(x, 0, PHIEN), n: (x) => trong(x, SO_MO),
  }),
  tom: {
    y: 'Satellite images, news-reading bots, and machine learning all sound exciting. They only help if the data can be trusted and tells you something the price doesn’t show yet. A great result can also be the luckiest of many tries.',
    choi: 'Tell a bot what to do as shocking news unfolds, find how sure you must be to sell right away, then judge an AI model someone wants to sell you.',
  },
  thuatNgu: {
    thaythe: ['Alternative data', 'Information other than prices and financial statements, such as satellite images or social media posts, used to get ahead of the official figures. The book doesn’t use this name.'],
    camtinh: ['Sentiment strategy', 'An algorithm reads news and social media, scores how hopeful or fearful the crowd is, then buys or sells on that score.'],
    hocmay: ['Machine learning', 'A model finds rules in past data by itself, instead of following rules a person wrote.'],
  },
  cauHoi: [
    {
      id: 'b24-bai-xe',
      text: 'You buy satellite images and count 20% more cars in a supermarket chain’s parking lots than last quarter. What else do you need to know before buying the stock?',
      options: [
        { id: 'gia', right: true, text: 'Whether the price rose after busier quarters in the past', why: 'The count is only useful if it has a record of telling you something the price didn’t show yet. If plenty of people buy the same images, the price has already moved. And parking lots are always packed in the quarter before Tet, the Lunar New Year.' },
        { id: 'them', text: 'The count from a few dozen more lots, to make it more accurate', why: 'A more careful count tells you more about cars. It still doesn’t tell you whether more cars means a profit on the stock.' },
        { id: 'net', text: 'Whether the images are sharp enough to read license plates', why: 'You’re only counting cars, so you don’t need the plates. Sharper images won’t tell you anything about the stock either.' },
        { id: 'khong', text: 'Nothing. The images are real data, so go ahead and buy', why: 'The images and the cars are real, and the stock can still fall. The chain may be selling at a loss to bring people in, or the price may already reflect the crowds.' },
      ],
    },
    {
      id: 'b24-mot-tai-khoan',
      text: 'Your bot sells whenever the verified account of a major news agency posts the word “explosion” or “war.” A colleague says that’s safe because the account is verified. What do you fix first?',
      options: [
        { id: 'haiNguon', right: true, text: 'With only one source, let the bot sell a small amount', why: 'The account in 2013 really was the agency’s. Someone else was typing. A small sale keeps a mistake cheap, and the bot can sell the rest once a second, independent source confirms the news.' },
        { id: 'tu', text: 'Add a few hundred keywords so no bad news slips by', why: 'More keywords make the bot easier to set off, and a fake tweet still gets through exactly as before.' },
        { id: 'nhanh', text: 'Rent a server next to the exchange to sell sooner', why: 'Selling sooner makes each fake tweet a little cheaper, but the bot still puts blind faith in a single line of text.' },
        { id: 'thoi', text: 'Nothing. A verified account is reliable enough', why: 'The badge tells you who the account belongs to. It can’t tell you who is typing right now.' },
      ],
    },
    {
      id: 'b24-soi-vet-nut',
      text: 'A friend uses [[hocmay|machine learning]] at a factory. Her model checks photos of new products for cracks and gets 99% of them right. She uses the same approach to predict whether a stock will rise or fall tomorrow. The model studied 10 years of prices, and on those same 10 years it is right 97% of the time. What do you think?',
      options: [
        { id: 'thuoc', right: true, text: 'Suspicious. It has probably memorized those 10 years', why: 'Cracks look much the same every year, so a model can learn them. Daily prices are mostly noise, and about the only way to reach 97% is to remember the past. You’ll know once it predicts days it hasn’t studied.' },
        { id: 'mung', text: 'Good news. 97% is close to the factory result', why: 'You can’t compare the two. The 99% was measured on new photos, and the 97% on the very data the model learned from.' },
        { id: 'to', text: 'It needs a bigger model to get to 99%', why: 'The bigger the model, the more easily it remembers each past day. Its score on data it has studied will look even better, while tomorrow stays pure guesswork.' },
        { id: 'phut', text: 'Switch to minute prices, since more data removes the noise', why: 'Minute prices come with noise of their own, which only gives the model more to memorize. The first thing to do is test it on days it has never seen.' },
      ],
    },
  ],
};
