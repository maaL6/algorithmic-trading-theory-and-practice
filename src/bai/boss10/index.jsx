import { BossShell } from '../../ui/boss-shell.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { signed } from '../../core/format.js';
import { THANG } from './mo-phong.js';

const TIN = [
  { id: 1, o: ['Thứ Hai', '8:31', 'Lên', '+4,2'] }, { id: 2, o: ['Thứ Ba', '8:30', 'Xuống', '−7,8'] }, { id: 3, o: ['Thứ Tư', '8:33', 'Xuống', '−1,1'] },
  { id: 4, o: ['Thứ Năm', '8:30', 'Lên', '+9,6'] }, { id: 5, o: ['Thứ Sáu', '8:32', 'Lên', '+2,5'] },
];
const CAI = [
  { id: 'phi', o: ['Phí, thuế, slippage', '0', '0,95 điểm'] },
  { id: 'khop', o: ['Giá khớp', 'nến báo tín hiệu', 'trễ một nến, mất 0,3 điểm'] },
  { id: 'lai', o: ['Lãi mỗi round trip', '1,1 điểm', 'chưa ai tính'] },
];
const NHAT_KY = [
  { id: 1, o: ['12/11', '10,0', '4'] }, { id: 2, o: ['25/11', '8,0', '5'] }, { id: 3, o: ['9/12', '13,3', '3'] }, { id: 4, o: ['Sáng nay', '0,4', '100'] },
];
const SO = [
  { id: 'may', o: ['Thuật toán tự chạy', '60', <span class="up">+14</span>] }, { id: 'tay', o: ['Bị sửa tay', '30', <span class="down">−6</span>] }, { id: 'ca', o: ['Cả quý', '90', <span class="up">+8</span>] },
];

function Bang({ ten, ghi = 'Mô phỏng', ...b }) {
  return <div class="board"><div class="board-head"><h3>{ten}</h3><span>{ghi}</span></div><NhatKy label={ten} {...b} /></div>;
}

export default function Boss10() {
  return (
    <BossShell so={10} bang={(v) => ({
      'x10-nam-tin': <Bang ten="Năm tin nhắn từ số lạ" cot={['Ngày', 'Giờ nhận', 'Nội dung', 'Cuối phiên (điểm)']} dong={TIN} />,
      'x10-cai-dat': <Bang ten="Cài đặt của phần mềm và lúc chạy thật" cot={['Mục', 'Phần mềm', 'Desk chạy thật']} dong={CAI} />,
      'x10-quy-song': <Bang ten="Desk của Minh năm ngoái" ghi="Mô phỏng, triệu đồng" cao={300} cot={['Tháng', 'Lãi lỗ của desk', 'Rút để sinh hoạt']} dong={THANG.map((x, i) => ({ id: i, o: [i + 1, <span class={x > 0 ? 'up' : 'down'}>{signed(x)}</span>, 30] }))} />,
      'x10-chia-nho': <Bang ten="Log tính số hợp đồng của bot" cot={['Ngày', 'Cách stop-loss (điểm)', 'Số hợp đồng']} dong={NHAT_KY} />,
      'x10-so-pha': <Bang ten="Kết quả quý vừa rồi" ghi="Mô phỏng, triệu đồng" cot={['Loại lệnh', 'Số lệnh', 'Lãi lỗ']} dong={SO} />,
    })[v.id] ?? null} />
  );
}
