import { BossShell } from '../../ui/boss-shell.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { signed } from '../../core/format.js';
import { THANG } from './mo-phong.js';

const TIN = [
  { id: 1, o: ['Monday', '8:31', 'Up', '+4.2'] }, { id: 2, o: ['Tuesday', '8:30', 'Down', '−7.8'] }, { id: 3, o: ['Wednesday', '8:33', 'Down', '−1.1'] },
  { id: 4, o: ['Thursday', '8:30', 'Up', '+9.6'] }, { id: 5, o: ['Friday', '8:32', 'Up', '+2.5'] },
];
const CAI = [
  { id: 'phi', o: ['Fees, tax, slippage', '0', '0.95 points'] },
  { id: 'khop', o: ['Fill price', 'the signal candle', 'one candle later, costs 0.3 points'] },
  { id: 'lai', o: ['Profit per round trip', '1.1 points', 'nobody has checked'] },
];
const NHAT_KY = [
  { id: 1, o: ['12 November', '10.0', '4'] }, { id: 2, o: ['25 November', '8.0', '5'] }, { id: 3, o: ['9 December', '13.3', '3'] }, { id: 4, o: ['This morning', '0.4', '100'] },
];
const SO = [
  { id: 'may', o: ['Left to the algorithm', '60', <span class="up">+14</span>] }, { id: 'tay', o: ['Changed by hand', '30', <span class="down">−6</span>] }, { id: 'ca', o: ['Whole quarter', '90', <span class="up">+8</span>] },
];

function Bang({ ten, ghi = 'Simulated', ...b }) {
  return <div class="board"><div class="board-head"><h3>{ten}</h3><span>{ghi}</span></div><NhatKy label={ten} {...b} /></div>;
}

export default function Boss10() {
  return (
    <BossShell so={10} bang={(v) => ({
      'x10-nam-tin': <Bang ten="Five messages from an unknown number" cot={['Day', 'Received', 'Message', 'By the close (points)']} dong={TIN} />,
      'x10-cai-dat': <Bang ten="The software’s settings and the live desk" cot={['', 'Software', 'Live desk']} dong={CAI} />,
      'x10-quy-song': <Bang ten="Minh’s desk last year" ghi="Simulated, million VND" cao={300} cot={['Month', 'Desk profit or loss', 'Taken out to live on']} dong={THANG.map((x, i) => ({ id: i, o: [i + 1, <span class={x > 0 ? 'up' : 'down'}>{signed(x)}</span>, 30] }))} />,
      'x10-chia-nho': <Bang ten="The bot’s order size log" cot={['Date', 'Distance to stop-loss (points)', 'Contracts']} dong={NHAT_KY} />,
      'x10-so-pha': <Bang ten="Last quarter’s results" ghi="Simulated, million VND" cot={['Kind of trade', 'Trades', 'Profit or loss']} dong={SO} />,
    })[v.id] ?? null} />
  );
}
