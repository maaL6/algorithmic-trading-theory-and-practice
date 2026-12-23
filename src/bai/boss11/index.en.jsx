import { BossShell } from '../../ui/boss-shell.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { num } from '../../core/format.js';

const O = [
  { id: 1, o: ['Foreign investors on VN30', '−34 billion VND', '11:20'] },
  { id: 2, tone: 'mo', o: ['Prices of the 30 stocks', 'blank', 'never'] },
  { id: 3, tone: 'mo', o: ['World indexes', '+0.4%', '23:05 on Friday'] },
];
const GIU = [['March', 9200, 0], ['April', 3100, 11900], ['Two later months', 800, 800]].map(([k, a, b]) => ({ id: k, o: [k, num(a), num(b)] }));
const FILE = [
  ['Historical file, used for the backtest', '15:10', 'the whole day'],
  ['Live data', '14:00', 'the day so far'],
].map((o, i) => ({ id: i, o }));
const QUY_MO = [['When you wrote the rule', 25000, '1.2%'], ['Now', 15000, '2%']].map(([k, a, b]) => ({ id: k, o: [k, `${num(a)} billion VND`, b] }));

function Bang({ ten, ghi, ...b }) {
  return <div class="board"><div class="board-head"><h3>{ten}</h3><span>{ghi}</span></div><NhatKy label={ten} {...b} /></div>;
}

export default function Boss11() {
  return (
    <BossShell so={11} bang={(v) => ({
      'x11-o-dung-hinh': <Bang ten="The data portal at 11:20" ghi="Simulated" cot={['Panel', 'Showing', 'Last update']} dong={O} />,
      'x11-sang-thang': <Bang ten="Contracts held by foreign investors" ghi="Simulated" cot={['Contract month', 'Before expiry', 'After expiry']} dong={GIU} />,
      'x11-hai-gio-khac-nhau': <Bang ten="The same “foreign investors” column" ghi="Simulated" cot={['Data', 'Recorded at', 'Covers']} dong={FILE} />,
      'x11-nguong-cu': <Bang ten="A threshold of 300 billion VND" ghi="Simulated" cot={['Time', 'Traded per day', '300 billion as a share']} dong={QUY_MO} />,
    })[v.id] ?? null} />
  );
}
