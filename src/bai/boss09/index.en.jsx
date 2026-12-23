import { BossShell } from '../../ui/boss-shell.jsx';
import { NhatKy } from '../../ui/hinh.jsx';

const HANG = [
  { id: 'p', o: ['P', 'Buy 10', '4', '20 ms'] },
  { id: 'q', o: ['Q', 'Buy 20', '6', '35 ms'] },
  { id: 'r', o: ['R', 'Sell 10', '1', '15 ms'] },
  { id: 's', o: ['S', 'Buy 20', '11', '3,000 ms'] },
];
const VON = [
  { id: 120, o: ['120', '72', '0'] }, { id: 80, o: ['80', '69', '18'] },
  { id: 60, o: ['60', '54', '27'] }, { id: 40, o: ['40', '33', '36'] },
];
const TONE = (x) => <span class={x.startsWith('−') ? 'down' : 'up'}>{x}</span>;
const SO = [
  { id: 'sk', o: ['Account statement', TONE('+4')] },
  { id: 'a', o: ['Own records, A', TONE('+15')] },
  { id: 'b', o: ['Own records, B', TONE('−11')] },
];
const GIU = [
  { id: 'cp', o: ['Stocks', '600', '1.20'] },
  { id: 'h1', o: ['Long contract 1', '160', '0.32'] },
  { id: 'h2', o: ['Long contract 2', '160', '0.32'] },
];
const KHOP = [
  { id: 1, o: ['Seen by the backtest', '45', TONE('+0.8')] },
  { id: 2, o: ['Only in real fills', '25', TONE('−1.2')] },
];

function Bang({ ten, ghi, ...b }) {
  return <div class="board"><div class="board-head"><h3>{ten}</h3><span>{ghi}</span></div><NhatKy label={ten} {...b} /></div>;
}

export default function Boss09() {
  return (
    <BossShell so={9} bang={(v) => ({
      'x09-hang-doi': <Bang ten="The queue, with capital left for 20 contracts" ghi="Simulated" cot={['Signal', 'Contracts', 'Profit, million VND', 'Delay']} dong={HANG} />,
      'x09-muc-von': <Bang ten="Income per quarter" ghi="Simulated, million VND" cot={['Capital kept (contracts)', 'Trading profit', 'Rent']} dong={VON} />,
      'x09-tach-so': <Bang ten="Profit and loss this quarter" ghi="Simulated, million VND" cot={['Source', 'Profit or loss']} dong={SO} />,
      'x09-ha-beta': <Bang ten="Portfolio on 500 million VND of capital" ghi="Simulated" cot={['Holding', 'Value, million VND', 'Adds to beta']} dong={GIU} />,
      'x09-hua-lai': <Bang ten="For every 100 limit orders" ghi="Simulated" cot={['Fills', 'Orders', 'Points per order']} dong={KHOP} />,
    })[v.id] ?? null} />
  );
}
