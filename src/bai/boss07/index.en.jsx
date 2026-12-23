import { BossShell } from '../../ui/boss-shell.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { num, signed } from '../../core/format.js';

const HAI_SO = [
  { id: 'may', o: ['Your system', '0', '14:09'] },
  { id: 'cty', o: ['Your broker', 'Long 10', '14:11'] },
];
const LENH = [
  { id: 'qd', o: ['Decision', num(40_000), num(20_000)] },
  { id: 'gui', o: ['Order sent', num(40_300), num(20_000)] },
  { id: 'khop', o: ['Fills, average price', num(40_350), num(20_000)] },
  { id: 'phi', o: ['Fee per share', num(50), ''] },
];
const NOI = [['a', 'A', 'Buy', 25_100, 25_000], ['b', 'B', 'Sell', 40_120, 40_000], ['c', 'C', 'Sell', 19_900, 20_000]]
  .map(([id, ten, chieu, gia, vwap]) => ({ id, o: [ten, chieu, num(gia), num(vwap)] }));
const TRUOT = [[5, 0.3], [6, 0.5], [7, 0.7], [8, 0.9]].map(([tuan, truot]) => ({
  id: tuan, o: [tuan, num(0.9, 1), num(truot, 1), <span class={truot < 0.9 ? 'up' : 'tc'}>{signed(0.9 - truot, 1)}</span>],
}));

function Bang({ ten, ghi, ...b }) {
  return <div class="board"><div class="board-head"><h3>{ten}</h3><span>{ghi}</span></div><NhatKy label={ten} {...b} /></div>;
}

export default function Boss07() {
  return (
    <BossShell so={7} bang={(v) => ({
      'x07-hai-so': <Bang ten="Week 1, position at 14:11" ghi="Simulated" cot={['Source', 'Contracts held', 'Updated at']} dong={HAI_SO} />,
      'x07-thu-pham': <Bang ten="Week 3, the weekly purchase" ghi="Simulated" cot={['Moment', 'Price (VND)', 'Shares']} dong={LENH} />,
      'x07-chon-noi-ban': <Bang ten="Week 5, average of 60 orders per broker" ghi="Simulated" cot={['Broker', 'Side', 'Fill price', 'VWAP']} dong={NOI} />,
      'x07-truot-dan': <Bang ten="The last four weeks, points per trade" ghi="Simulated" cot={['Week', 'Before slippage', 'Slippage', 'What is left']} dong={TRUOT} />,
    })[v.id] ?? null} />
  );
}
