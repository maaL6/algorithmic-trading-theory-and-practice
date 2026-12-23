import { BossShell } from '../../ui/boss-shell.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { num, signed } from '../../core/format.js';

const SMA = [
  { id: 'cao', o: ['Highest price', num(1042, 1)] }, { id: 'thap', o: ['Lowest price', num(1036.5, 1)] },
  { id: 'nay', o: ['Price now', num(1040.2, 1)] }, { id: 'sma', o: ['200-tick SMA', num(1044.9, 1)] },
];
const CAT_LO = [
  { id: 1, o: ['10:31:02', 'Stop-loss hit, sell order for 10 sent', '10'] }, { id: 2, o: ['10:31:03', 'Order 1 fills 5', '5'] },
  { id: 3, o: ['10:31:03', 'Still holding 5, sell order for 5 more sent', '10'] }, { id: 4, o: ['10:31:04', 'Order 1 fills the other 5', '5'] },
  { id: 5, o: ['10:31:05', 'Order 2 fills 5', '0'] },
];
const BON_TRAM = [
  { id: 'thang', o: ['Wins', '160', '6 − 1 = 5'] }, { id: 'thua', o: ['Losses', '240', '4 + 1 = 5'] },
];
const TONG_KET = [
  { id: 'gia', o: ['Profit from price moves', <span class="up">{signed(2, 0)}</span>] }, { id: 'phi', o: ['Fees, taxes and slippage', <span class="down">{signed(-120, 0)}</span>] },
  { id: 'tong', o: ['Total for 120 trades', <span class="down">{signed(-118, 0)}</span>] }, { id: 'lech', o: ['Position mismatches in 8 weeks', '0'] },
];

function Bang({ ten, ghi, ...b }) {
  return <div class="board"><div class="board-head"><h3>{ten}</h3><span>{ghi}</span></div><NhatKy label={ten} {...b} /></div>;
}

export default function Boss12() {
  return (
    <BossShell so={12} bang={(v) => ({
      'x12-trung-binh': <Bang ten="Day two, the last 200 ticks" ghi="Made-up numbers" cot={['', 'Points']} dong={SMA} />,
      'x12-ban-du': <Bang ten="Week three, the stop-loss log" ghi="Made-up numbers" cot={['Time', 'Log entry', 'Waiting to fill']} dong={CAT_LO} />,
      'x12-bon-muoi-phan-tram': <Bang ten="400 trades after three months" ghi="Made-up numbers, paper trades included" cot={['Result', 'Trades', 'Points each, after costs']} dong={BON_TRAM} />,
      'x12-buoc-tiep': <Bang ten="120 paper trades" ghi="Made-up numbers, in points" cot={['', 'Result']} dong={TONG_KET} />,
    })[v.id] ?? null} />
  );
}
