import { BossShell } from '../../ui/boss-shell.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { num, signed } from '../../core/format.js';

const LAP = Array.from({ length: 8 }, (_, i) => {
  const s = 6 + Math.floor(i / 2) * 3 + (i % 2), mua = i % 2 === 0;
  return { id: i, tone: mua ? undefined : 'down', o: [`09:14:${String(s).padStart(2, '0')}`, mua ? 'Mua 2' : 'Bán 2', num(mua ? 1250.5 : 1249.8, 1), mua ? '' : `${signed(-0.7, 1)} điểm`] };
});
const NGUON = [['A', 1252, 40, 0, 1252, 'tc'], ['B', 1246.1, 0.4, 1, 1246.3], ['C', 1246, 0.6, 1, 1246.2]]
  .map(([ten, gia, cach, le, truoc, tone]) => ({ id: ten, tone, o: [ten, num(gia, 1), `${num(cach, le)} giây trước`, num(truoc, 1)] }));
const BEN_BAN = [[1250.1, 1, 1], [1270, 2, 3], [1272, 5, 8]]
  .map(([gia, n, cong], i) => ({ id: i + 1, tone: i ? 'down' : undefined, o: [num(gia, 1), num(n), num(cong)] }));

function Bang({ ten, ghi, ...b }) {
  return <div class="board"><div class="board-head"><h3>{ten}</h3><span>{ghi}</span></div><NhatKy label={ten} {...b} /></div>;
}

export default function Boss01() {
  return (
    <BossShell so={1} bang={(v) => ({
      'x01-vong-lap': <Bang ten="Log lệnh lúc 9 giờ 14" ghi="Mô phỏng" cot={['Giờ', 'Lệnh', 'Giá khớp', 'Lãi lỗ mỗi lượt']} dong={LAP} />,
      'x01-dung-hinh': <Bang ten="Ba nguồn giá lúc 9:41:20" ghi="Mô phỏng" cot={['Nguồn', 'Giá mới nhất', 'Đổi lần cuối', 'Giá trước đó']} dong={NGUON} />,
      'x01-so-lenh': <Bang ten="Bên bán trong order book" ghi="Mô phỏng" cot={['Giá chào bán', 'Số hợp đồng', 'Cộng dồn']} dong={BEN_BAN} />,
    })[v.id] ?? null} />
  );
}
