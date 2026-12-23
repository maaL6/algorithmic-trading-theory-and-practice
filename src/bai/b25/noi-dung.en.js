import { banGhi, theo, trong } from '../kiem.js';
import { DUNG } from './mo-phong.js';

// Ids, validators and the right answers must match noi-dung.js: both versions share one saved progress.
export default {
  phut: 10,
  kiemPhieu: (g) => trong(g, ['da', 'nguoc', 'haimuoi', 'chat']),
  // tin: answers after 5, 20, 100 and 500 cases (q: keeps rising, h: turns back down). xep: group chosen for each card. cham: answers checked.
  kiemVan: theo({
    tin: (x) => typeof x === 'string' && /^[qh]{0,4}$/.test(x),
    xep: (x) => banGhi(x, (k) => Object.hasOwn(DUNG, k), (v) => trong(v, ['nt', 'cx'])),
    cham: (x) => x === true,
  }),
  tom: {
    y: 'Crowd psychology can explain why a price keeps rising and also why it turns around, so all it gives you is a hypothesis. To find out which way is right, you need enough data.',
    choi: 'Decide where a stock goes after five up days as more and more cases come in, then sort eight quotes from a group chat by how you would fix them.',
  },
  thuatNgu: {
    hanhvi: ['Behavioral finance', 'The study of why people make irrational decisions about money, and why they keep making the same kinds of mistakes.'],
    nhanthuc: ['Cognitive error', 'A mistake in reasoning. Better information or a clear explanation can usually fix it.'],
    camxuc: ['Emotional bias', 'A decision skewed by feelings such as fear, regret, or pride. Knowing about it rarely stops it, so you need a rule that does.'],
    sanco: ['Availability bias', 'Thinking something happens often because it comes to mind easily. After five up days in a row, you expect tomorrow to be up too.'],
  },
  cauHoi: [
    {
      id: 'b25-ve-lai-50',
      text: 'You bought at 50,000 VND and the price is now 38,000. You admit the bad news is real, but you still say, “I’ll sell when it gets back to 50,000.” Which two biases are at work?',
      options: [
        { id: 'neo-lo', right: true, text: 'Anchoring (clinging to an old price) and loss aversion (dreading a loss)', why: 'The 50,000 is only what you happened to pay, and the market has no idea. You’re holding out for exactly that price because selling any lower means accepting a loss.' },
        { id: 'xacnhan', text: 'Confirmation bias (hearing only the good news) and hindsight bias (“I knew it all along”)', why: 'Confirmation bias would mean ignoring the bad news, and you’ve admitted it’s real. Hindsight bias would have you claiming you saw this coming, and you haven’t said that either.' },
        { id: 'tutin', text: 'Overconfidence (too sure of yourself) and illusion of control (feeling in charge of the price)', why: 'You aren’t claiming to be good at this or to have any power over the price. You just don’t want to sell at a loss.' },
        { id: 'sohuu', text: 'Availability bias (trusting what comes to mind) and framing (swayed by the wording)', why: 'No memorable news is driving you here, and nobody has reworded the question. What’s holding you back is the price you paid.' },
      ],
    },
    {
      id: 'b25-cau-dung-duoc',
      text: 'Four colleagues send you ideas for an algorithm. Which one can you backtest right away?',
      options: [
        { id: 'luat', right: true, text: 'After five up days adding up to more than 10%, shorting VN30 futures for five days makes money after fees', why: 'It has an entry condition, an instrument, a holding period, and costs. Most of all, it can turn out to be wrong. If the backtest loses money, you drop it.' },
        { id: 'hungphan', text: 'Small investors tend to get carried away at the end of a rally, so the end of a rally is usually a dangerous time', why: 'This may well be true, but you only know where a rally ended once it’s over. There is nothing here for an algorithm to calculate.' },
        { id: 'solo', text: 'The market will keep going up because the crowd is afraid of missing out', why: 'It sounds reasonable, but it doesn’t say for how long, or what would prove it wrong. It can explain any outcome.' },
        { id: 'thongminh', text: 'Buy when the crowd’s emotions peak, then sell once they cool down', why: 'To run this, you’d have to say which number measures emotion. Without a measurement, everyone will read it differently.' },
      ],
    },
    {
      id: 'b25-lan-nay-khac',
      text: 'You wrote yourself a rule: sell at a 3% loss. The last two times the price hit that level, you looked at the screen, thought “this time is different,” and didn’t sell. You know by heart why losses should be cut. How do you make sure the rule holds next time?',
      options: [
        { id: 'may', right: true, text: 'Have an algorithm send the sell order at a 3% loss', why: 'You don’t lack information. The fear of taking a loss freezes you at the very moment you have to act, so give that job to an algorithm, and set it up while you’re calm.' },
        { id: 'doc', text: 'Read more about loss aversion to stay clear-headed', why: 'Reading helps with cognitive errors, when your reasoning is wrong. Here you knew exactly what to do and didn’t do it. Knowing the name of the feeling doesn’t make selling any easier.' },
        { id: 'noi', text: 'Move the limit to 6% so you’re not put on the spot', why: 'At 6% you’ll run into the same feeling again, with a loss twice as big.' },
        { id: 'chuong', text: 'Set an alarm for a 3% loss, then sell by hand', why: 'Both times you already knew the price had hit your level. An alarm only tells you that again. What failed was the selling.' },
      ],
    },
  ],
};
