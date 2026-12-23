import { BossShell } from '../../ui/boss-shell.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { num } from '../../core/format.js';

const O = [
  { id: 1, o: ['Khối ngoại trên VN30', '−34 tỷ', '11:20'] },
  { id: 2, tone: 'mo', o: ['Bảng giá 30 cổ phiếu', 'trống', 'chưa có lần nào'] },
  { id: 3, tone: 'mo', o: ['Chỉ số thế giới', '+0,4%', '23:05 thứ Sáu'] },
];
const GIU = [['Tháng 3', 9200, 0], ['Tháng 4', 3100, 11900], ['Hai kỳ hạn xa', 800, 800]].map(([k, a, b]) => ({ id: k, o: [k, num(a), num(b)] }));
const FILE = [
  ['Dữ liệu lịch sử, dùng để backtest', '15:10', 'cả ngày'],
  ['Dữ liệu lúc chạy thật', '14:00', 'từ sáng tới lúc đó'],
].map((o, i) => ({ id: i, o }));
const QUY_MO = [['Lúc viết luật', 25000, '1,2%'], ['Bây giờ', 15000, '2%']].map(([k, a, b]) => ({ id: k, o: [k, `${num(a)} tỷ`, b] }));

function Bang({ ten, ghi, ...b }) {
  return <div class="board"><div class="board-head"><h3>{ten}</h3><span>{ghi}</span></div><NhatKy label={ten} {...b} /></div>;
}

export default function Boss11() {
  return (
    <BossShell so={11} bang={(v) => ({
      'x11-o-dung-hinh': <Bang ten="Cổng dữ liệu lúc 11:20" ghi="Mô phỏng" cot={['Ô', 'Đang hiện', 'Cập nhật lần cuối']} dong={O} />,
      'x11-sang-thang': <Bang ten="Số hợp đồng khối ngoại đang giữ" ghi="Mô phỏng" cot={['Kỳ hạn', 'Trước đáo hạn', 'Sau đáo hạn']} dong={GIU} />,
      'x11-hai-gio-khac-nhau': <Bang ten="Cùng một cột “khối ngoại”" ghi="Mô phỏng" cot={['Dữ liệu', 'Ghi lúc', 'Tính cho']} dong={FILE} />,
      'x11-nguong-cu': <Bang ten="Ngưỡng 300 tỷ" ghi="Mô phỏng" cot={['Thời điểm', 'Cả sàn mỗi phiên', '300 tỷ bằng']} dong={QUY_MO} />,
    })[v.id] ?? null} />
  );
}
