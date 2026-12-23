import { BossShell } from '../../ui/boss-shell.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { num, signed } from '../../core/format.js';

const SMA = [
  { id: 'cao', o: ['Giá cao nhất', num(1042, 1)] }, { id: 'thap', o: ['Giá thấp nhất', num(1036.5, 1)] },
  { id: 'nay', o: ['Giá lúc này', num(1040.2, 1)] }, { id: 'sma', o: ['SMA 200 tick', num(1044.9, 1)] },
];
const CAT_LO = [
  { id: 1, o: ['10:31:02', 'Chạm stop-loss, gửi lệnh bán 10', '10'] }, { id: 2, o: ['10:31:03', 'Lệnh 1 khớp 5', '5'] },
  { id: 3, o: ['10:31:03', 'Còn giữ 5, gửi thêm lệnh bán 5', '10'] }, { id: 4, o: ['10:31:04', 'Lệnh 1 khớp nốt 5', '5'] },
  { id: 5, o: ['10:31:05', 'Lệnh 2 khớp 5', '0'] },
];
const BON_TRAM = [
  { id: 'thang', o: ['Thắng', '160', '6 − 1 = 5'] }, { id: 'thua', o: ['Thua', '240', '4 + 1 = 5'] },
];
const TONG_KET = [
  { id: 'gia', o: ['Lãi lỗ do giá', <span class="up">{signed(2, 0)}</span>] }, { id: 'phi', o: ['Phí, thuế và slippage', <span class="down">{signed(-120, 0)}</span>] },
  { id: 'tong', o: ['Tổng cộng 120 round trip', <span class="down">{signed(-118, 0)}</span>] }, { id: 'lech', o: ['Số lần vị thế bị lệch trong 8 tuần', '0'] },
];

function Bang({ ten, ghi, ...b }) {
  return <div class="board"><div class="board-head"><h3>{ten}</h3><span>{ghi}</span></div><NhatKy label={ten} {...b} /></div>;
}

export default function Boss12() {
  return (
    <BossShell so={12} bang={(v) => ({
      'x12-trung-binh': <Bang ten="Ngày thứ hai, 200 tick vừa qua" ghi="Số liệu ví dụ" cot={['Mục', 'Điểm']} dong={SMA} />,
      'x12-ban-du': <Bang ten="Tuần thứ ba, log lúc cắt lỗ" ghi="Số liệu ví dụ" cot={['Giờ', 'Log ghi', 'Đang chờ khớp']} dong={CAT_LO} />,
      'x12-bon-muoi-phan-tram': <Bang ten="400 round trip sau ba tháng" ghi="Số liệu ví dụ, tính cả paper trading" cot={['Kết quả', 'Số round trip', 'Điểm mỗi lần, sau phí']} dong={BON_TRAM} />,
      'x12-buoc-tiep': <Bang ten="120 round trip paper trading" ghi="Số liệu ví dụ, đơn vị điểm" cot={['Khoản', 'Kết quả']} dong={TONG_KET} />,
    })[v.id] ?? null} />
  );
}
