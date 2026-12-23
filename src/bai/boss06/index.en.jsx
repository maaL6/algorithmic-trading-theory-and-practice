import { BossShell } from '../../ui/boss-shell.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { num, signed } from '../../core/format.js';

const BAN = [[24, 2], [22, -3], [25, 5], [21, 1], [23, 7], [22, 13]].map(([trong, ngoai], i) => ({
  id: i, tone: ngoai >= 10 ? 'tc' : undefined, o: [`Version ${i + 1}`, `${signed(trong, 0)}%`, `${signed(ngoai, 0)}%`, ngoai >= 10 ? '✓ Pass' : '✕ Fail'],
}));

const LENH = [0.4, -0.6, 0.3, -0.5, 0.7, 5.2, -0.4, 0.5, -0.3, 0.6, -0.4, 0.5];
const PAPER = LENH.map((x, i) => ({
  id: i, tone: x > 5 ? 'tc' : undefined,
  o: [num(i + 1), <span class={x > 0 ? 'up' : 'down'}>{signed(x, 1)}</span>, signed(LENH.slice(0, i + 1).reduce((s, y) => s + y, 0), 1)],
}));

const LECH = [
  ['4', 'No trade', 'Buy, +1.4'],
  ['9', 'Buy, −0.8', 'No trade'],
  ['17', 'Sell, −0.6', 'Buy, +0.6'],
  ['23', 'No trade', 'Sell, +1.1'],
  ['31', 'Buy, −0.9', 'Sell, +0.9'],
].map((o) => ({ id: o[0], o }));

const NHO = [
  ['Paper, two months earlier', '40', '+0.8'],
  ['Paper, same 35 trades', '35', '+0.1'],
  ['Small account', '35', '−0.1'],
].map((o, i) => ({ id: i, tone: i === 2 ? 'tc' : undefined, o }));

const SAP = [
  { id: 1, o: ['10:12:05', 'Buy 1, filled at 1,280.4', '1', '1'] },
  { id: 2, tone: 'mo', o: ['10:31:40', 'System down', '', '1'] },
  { id: 3, o: ['10:33:41', 'Automatic restart', '0', '1'] },
  { id: 4, tone: 'tc', o: ['10:33:43', 'Buy 1, filled at 1,281.0', '1', '2'] },
];

function Bang({ ten, ghi, ...b }) {
  return <div class="board"><div class="board-head"><h3>{ten}</h3><span>{ghi}</span></div><NhatKy label={ten} {...b} /></div>;
}

export default function Boss06() {
  return (
    <BossShell so={6} bang={(v) => ({
      'x06-ban-thu-sau': <Bang ten="Six versions, all run on the same data" ghi="Simulated, profit per year" cot={['', 'In-sample', 'Out-of-sample', 'Needs 10%']} dong={BAN} />,
      'x06-thang-som': <Bang ten="Paper trading, first 12 sessions" ghi="Simulated, million VND" cot={['Session', 'Profit or loss', 'Running total']} dong={PAPER} cao={296} />,
      'x06-hai-so-lech': <Bang ten="Five of the 11 sessions that differ" ghi="Simulated, million VND" cot={['Session', 'Paper trading', 'Backtest']} dong={LECH} />,
      'x06-nho-ma-lo': <Bang ten="Average profit per trade" ghi="Simulated, in points" cot={['', 'Trades', 'Per trade']} dong={NHO} />,
      'x06-mua-hai-lan': <Bang ten="The log, and how many contracts you hold" ghi="Simulated" cot={['Time', 'Event', 'System says', 'Broker says']} dong={SAP} />,
    })[v.id] ?? null} />
  );
}
