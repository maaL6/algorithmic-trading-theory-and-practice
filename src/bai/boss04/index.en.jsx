import { BossShell } from '../../ui/boss-shell.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { num, pct, signed, signedPct } from '../../core/format.js';
import { HO_SO, LENH, TRE, VONG, lai } from './mo-phong.js';

function Bang({ ten, ghi, ...b }) {
  return <div class="board"><div class="board-head"><h3>{ten}</h3><span>{ghi}</span></div><NhatKy label={ten} {...b} /></div>;
}
const tong = TRE.reduce((s, [, v]) => s + v, 0);

export default function Boss04() {
  return (
    <BossShell so={4} bang={(v) => ({
      'x04-ba-ho-so': <Bang ten="Three requests for capital" ghi="Made-up numbers" cot={['Author', 'Sets tried', 'In-sample profit', 'Out-of-sample runs', 'Out-of-sample profit']}
        dong={HO_SO.map((h) => ({ id: h.ten, o: [h.ten, num(h.bo), pct(h.thu), num(h.mo), h.rieng === null ? 'not run' : pct(h.rieng)] }))} />,
      'x04-nhat-ky-dep': <Bang ten="Five round trips from the trade log" ghi="Made-up prices, in points" cot={['No.', 'Bought at', 'Next minute’s open', 'Sold at', 'Open of the minute after']}
        dong={VONG.map((l, i) => ({ id: i, o: [num(i + 1), num(l.mua, 1), num(l.sauMua, 1), num(l.ban, 1), num(l.sauBan, 1)] }))} />,
      'x04-khop-hut': <Bang ten="Backtest and small account" ghi="Made-up numbers" cot={['', 'Backtest', 'Small account']}
        dong={[{ id: 'dat', o: ['Orders placed', num(1000), num(100)] }, { id: 'khop', o: ['Orders filled', num(660), num(51)] }, { id: 'lai', o: ['Profit per filled order', signedPct(0.003, 1), signedPct(-0.001, 1)] }]} />,
      'x04-lenh-vang': <Bang ten="Five trades from mid-March" ghi="Made-up prices" cot={['Bought on', 'Buy price', 'Sell price', 'Shares', 'Profit or loss (VND)']}
        dong={LENH.map((l) => ({ id: l.ngay, tone: lai(l) < 0 ? 'down' : undefined, o: [l.ngay, num(l.mua), num(l.ban), num(l.kl), signed(lai(l), 0)] }))} />,
      'x04-mot-giay': <Bang ten="From a new price to your order on the exchange" ghi="Made-up timings" cot={['Step', 'Time']}
        dong={[...TRE.map(([ten, v]) => ({ id: ten, o: [ten, `${num(v, 2)} seconds`] })), { id: 'tong', o: ['Total', `${num(tong, 2)} seconds`] }]} />,
    })[v.id] ?? null} />
  );
}
