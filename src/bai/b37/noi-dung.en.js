import { banGhi, mang, nguyen, theo, trong } from '../kiem.js';

const THE = ['chinh', 'mai', 'sua', 'ket', 'nho', 'taikhoan', 'chong'];

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 9,
  kiemPhieu: (g) => trong(g, ['het', 'nua', 'giay', 'bo']),
  kiemVan: theo({
    thu: (x) => mang(x, (k) => nguyen(k, 1, 9), 9) && x.length > 0,
    mo: (x) => typeof x === 'boolean',
    xep: (x) => banGhi(x, (k) => trong(k, THE), (v) => trong(v, ['trong', 'sach', 'toi', 'lo'])),
    cham: (x) => typeof x === 'boolean',
    lan: (x) => nguyen(x, 0, 9), // how many times the cards were checked
  }),
  tom: {
    y: 'A good out-of-sample result may only mean that the period suited the algorithm. Forward testing runs on prices nobody knows yet, so it is more objective, and you need both kinds of test.',
    choi: 'Move the line that splits ten years of data and watch the verdict change, run the algorithm through an eleventh year, then sort seven pieces of data into the right groups.',
  },
  cauHoi: [
    {
      id: 'b37-mua-du-lieu',
      text: 'You locked an algorithm’s rules last month. Today you buy prices for 2005 to 2011, which you have never looked at. If you run the algorithm on them, what kind of test is that?',
      options: [
        { id: 'tuong-lai', text: 'A forward test, because the rules were locked before you had the data', why: 'The data is new to you, but those prices were set long ago. A forward test needs prices that nobody knows while the algorithm is running.' },
        { id: 'ngoai-mau', right: true, text: 'One more out-of-sample backtest', why: 'These prices had no say in the rules, so they make a fair test. They are still the past, though, and a very different market from today’s. They can’t replace running on the prices to come.' },
        { id: 'trong-mau', text: 'An in-sample result, because the data is so old', why: 'In-sample means the data was used to write or tune the rules. Its age has nothing to do with it.' },
        { id: 'vo-ich', text: 'Nothing usable. Data bought after the rules are locked has to be thrown away', why: 'Buying it later doesn’t spoil it. Data is only spoiled when you change the rules after looking at it.' },
      ],
    },
    {
      id: 'b37-cung-mua-len',
      text: 'An algorithm returns 25% a year in-sample and 24% out-of-sample. Both periods fall in a strong bull market, and the algorithm only buys, never sells short. What do you most need to know?',
      options: [
        { id: 'du', text: 'Nothing. The two periods already agree', why: 'They agree because they met the same market regime. All they answer is how the algorithm does when prices rise.' },
        { id: 'chinh-them', text: 'What one more round of tuning does, so the two numbers match exactly', why: 'A gap of one percentage point means nothing. And tuning on the period you tested on ruins it as a test.' },
        { id: 'xau', right: true, text: 'How it behaves when the market falls or moves sideways', why: 'Some algorithms only make money in a rising market (p. 132). Until you see it in another regime, you can’t tell whether that 24% came from the algorithm or from the bull market.' },
        { id: 'von', text: 'How much capital it can take before its orders stop filling', why: 'You will need that too, but later. It is too early to talk about big money when you don’t know whether it survives a bad market.' },
      ],
    },
    {
      id: 'b37-ba-thang-truoc',
      text: 'A colleague wants to save time. Instead of waiting for the next three months, he “paper trades” the algorithm on the last three months of prices, fast-forwarded in one afternoon. What do you tell him?',
      options: [
        { id: 'duoc', text: 'Fine. Three months of prices are three months of prices', why: 'You have already lived through those three months. You knew where prices went before you decided to run the test, and the rules may have been written with that in mind.' },
        { id: 'chi-tiet', text: 'Fine, as long as the prices are recorded second by second', why: 'Detailed prices make the simulated fills more realistic. They don’t turn something that has happened into something nobody knows.' },
        { id: 'khong', right: true, text: 'No. That is just another backtest', why: 'The next three months are valuable because nobody knows them, including whoever wrote the rules. Fast-forward through the past and you lose exactly that. You also never see the orders run in real time.' },
      ],
    },
  ],
};
