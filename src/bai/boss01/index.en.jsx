import { BossShell } from '../../ui/boss-shell.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { num, signed } from '../../core/format.js';

const LAP = Array.from({ length: 8 }, (_, i) => {
  const s = 6 + Math.floor(i / 2) * 3 + (i % 2), mua = i % 2 === 0;
  return { id: i, tone: mua ? undefined : 'down', o: [`09:14:${String(s).padStart(2, '0')}`, mua ? 'Buy 2' : 'Sell 2', num(mua ? 1250.5 : 1249.8, 1), mua ? '' : `${signed(-0.7, 1)} points`] };
});
const NGUON = [['A', 1252, 40, 0, 1252, 'tc'], ['B', 1246.1, 0.4, 1, 1246.3], ['C', 1246, 0.6, 1, 1246.2]]
  .map(([ten, gia, cach, le, truoc, tone]) => ({ id: ten, tone, o: [ten, num(gia, 1), `${num(cach, le)} seconds ago`, num(truoc, 1)] }));
const BEN_BAN = [[1250.1, 1, 1], [1270, 2, 3], [1272, 5, 8]]
  .map(([gia, n, cong], i) => ({ id: i + 1, tone: i ? 'down' : undefined, o: [num(gia, 1), num(n), num(cong)] }));

function Bang({ ten, ghi, ...b }) {
  return <div class="board"><div class="board-head"><h3>{ten}</h3><span>{ghi}</span></div><NhatKy label={ten} {...b} /></div>;
}

export default function Boss01() {
  return (
    <BossShell so={1} bang={(v) => ({
      'x01-vong-lap': <Bang ten="Order log at 9:14" ghi="Simulated" cot={['Time', 'Order', 'Fill price', 'Result']} dong={LAP} />,
      'x01-dung-hinh': <Bang ten="Three price feeds at 9:41:20" ghi="Simulated" cot={['Feed', 'Latest price', 'Last change', 'Price before that']} dong={NGUON} />,
      'x01-so-lenh': <Bang ten="Sellers in the order book" ghi="Simulated" cot={['Asking price', 'Contracts', 'Running total']} dong={BEN_BAN} />,
    })[v.id] ?? null} />
  );
}
