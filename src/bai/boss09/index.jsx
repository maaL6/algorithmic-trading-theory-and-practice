import { BossShell } from '../../ui/boss-shell.jsx';
import { NhatKy } from '../../ui/hinh.jsx';

const HANG = [
  { id: 'p', o: ['P', 'Mua 10', '4', '20 ms'] },
  { id: 'q', o: ['Q', 'Mua 20', '6', '35 ms'] },
  { id: 'r', o: ['R', 'Bán 10', '1', '15 ms'] },
  { id: 's', o: ['S', 'Mua 20', '11', '3.000 ms'] },
];
const VON = [
  { id: 120, o: ['120', '72', '0'] }, { id: 80, o: ['80', '69', '18'] },
  { id: 60, o: ['60', '54', '27'] }, { id: 40, o: ['40', '33', '36'] },
];
const TONE = (x) => <span class={x.startsWith('−') ? 'down' : 'up'}>{x}</span>;
const SO = [
  { id: 'sk', o: ['Sao kê chung', TONE('+4')] },
  { id: 'a', o: ['Sổ nội bộ, A', TONE('+15')] },
  { id: 'b', o: ['Sổ nội bộ, B', TONE('−11')] },
];
const GIU = [
  { id: 'cp', o: ['Cổ phiếu', '600', '1,20'] },
  { id: 'h1', o: ['Long hợp đồng 1', '160', '0,32'] },
  { id: 'h2', o: ['Long hợp đồng 2', '160', '0,32'] },
];
const KHOP = [
  { id: 1, o: ['Backtest cũng thấy', '45', TONE('+0,8')] },
  { id: 2, o: ['Chỉ có khi khớp thật', '25', TONE('−1,2')] },
];

function Bang({ ten, ghi, ...b }) {
  return <div class="board"><div class="board-head"><h3>{ten}</h3><span>{ghi}</span></div><NhatKy label={ten} {...b} /></div>;
}

export default function Boss09() {
  return (
    <BossShell so={9} bang={(v) => ({
      'x09-hang-doi': <Bang ten="Queue, còn vốn cho 20 hợp đồng" ghi="Mô phỏng" cot={['Tín hiệu', 'Hợp đồng', 'Lãi, triệu', 'Đã trễ']} dong={HANG} />,
      'x09-muc-von': <Bang ten="Tiền thu về mỗi quý" ghi="Mô phỏng, triệu đồng" cot={['Vốn giữ lại (hợp đồng)', 'Thuật toán lãi', 'Tiền cho thuê']} dong={VON} />,
      'x09-tach-so': <Bang ten="Lãi lỗ quý này" ghi="Mô phỏng, triệu đồng" cot={['Nguồn', 'Lãi lỗ']} dong={SO} />,
      'x09-ha-beta': <Bang ten="Danh mục, trên vốn 500 triệu" ghi="Mô phỏng" cot={['Đang giữ', 'Trị giá, triệu', 'Góp vào beta']} dong={GIU} />,
      'x09-hua-lai': <Bang ten="Trong mỗi 100 limit order" ghi="Mô phỏng" cot={['Lệnh khớp', 'Số lệnh', 'Điểm mỗi lệnh']} dong={KHOP} />,
    })[v.id] ?? null} />
  );
}
