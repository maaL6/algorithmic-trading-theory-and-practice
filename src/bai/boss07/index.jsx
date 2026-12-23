import { BossShell } from '../../ui/boss-shell.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { num, signed } from '../../core/format.js';

const HAI_SO = [
  { id: 'may', o: ['Hệ thống của bạn', '0', '14:09'] },
  { id: 'cty', o: ['Công ty chứng khoán', 'Long 10', '14:11'] },
];
const LENH = [
  { id: 'qd', o: ['Lúc quyết định', num(40_000), num(20_000)] },
  { id: 'gui', o: ['Lúc gửi lệnh', num(40_300), num(20_000)] },
  { id: 'khop', o: ['Khớp, giá trung bình', num(40_350), num(20_000)] },
  { id: 'phi', o: ['Phí mỗi cổ phiếu', num(50), ''] },
];
const NOI = [['a', 'A', 'Mua', 25_100, 25_000], ['b', 'B', 'Bán', 40_120, 40_000], ['c', 'C', 'Bán', 19_900, 20_000]]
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
      'x07-hai-so': <Bang ten="Tuần 1, vị thế lúc 14:11" ghi="Mô phỏng" cot={['Nguồn', 'Hợp đồng đang giữ', 'Cập nhật lúc']} dong={HAI_SO} />,
      'x07-thu-pham': <Bang ten="Tuần 3, lệnh mua hằng tuần" ghi="Mô phỏng" cot={['Thời điểm', 'Giá (đồng)', 'Cổ phiếu']} dong={LENH} />,
      'x07-chon-noi-ban': <Bang ten="Tuần 5, trung bình 60 lệnh của mỗi công ty" ghi="Mô phỏng" cot={['Công ty', 'Chiều', 'Giá khớp', 'VWAP']} dong={NOI} />,
      'x07-truot-dan': <Bang ten="Bốn tuần gần nhất, số điểm mỗi lệnh" ghi="Mô phỏng" cot={['Tuần', 'Trước slippage', 'Slippage', 'Còn lại']} dong={TRUOT} />,
    })[v.id] ?? null} />
  );
}
