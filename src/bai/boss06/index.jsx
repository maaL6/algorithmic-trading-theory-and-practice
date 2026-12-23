import { BossShell } from '../../ui/boss-shell.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { num, signed } from '../../core/format.js';

const BAN = [[24, 2], [22, -3], [25, 5], [21, 1], [23, 7], [22, 13]].map(([trong, ngoai], i) => ({
  id: i, tone: ngoai >= 10 ? 'tc' : undefined, o: [`Bản ${i + 1}`, `${signed(trong, 0)}%`, `${signed(ngoai, 0)}%`, ngoai >= 10 ? '✓ Đạt' : '✕ Không đạt'],
}));

const LENH = [0.4, -0.6, 0.3, -0.5, 0.7, 5.2, -0.4, 0.5, -0.3, 0.6, -0.4, 0.5];
const PAPER = LENH.map((x, i) => ({
  id: i, tone: x > 5 ? 'tc' : undefined,
  o: [num(i + 1), <span class={x > 0 ? 'up' : 'down'}>{signed(x, 1)}</span>, signed(LENH.slice(0, i + 1).reduce((s, y) => s + y, 0), 1)],
}));

const LECH = [
  ['4', 'Không có lệnh', 'Mua, +1,4'],
  ['9', 'Mua, −0,8', 'Không có lệnh'],
  ['17', 'Bán, −0,6', 'Mua, +0,6'],
  ['23', 'Không có lệnh', 'Bán, +1,1'],
  ['31', 'Mua, −0,9', 'Bán, +0,9'],
].map((o) => ({ id: o[0], o }));

const NHO = [
  ['Paper, hai tháng trước', '40', '+0,8'],
  ['Paper, cùng 35 lệnh', '35', '+0,1'],
  ['Tài khoản nhỏ', '35', '−0,1'],
].map((o, i) => ({ id: i, tone: i === 2 ? 'tc' : undefined, o }));

const SAP = [
  { id: 1, o: ['10:12:05', 'Mua 1, khớp ở 1.280,4', '1', '1'] },
  { id: 2, tone: 'mo', o: ['10:31:40', 'Hệ thống sập', '', '1'] },
  { id: 3, o: ['10:33:41', 'Tự khởi động lại', '0', '1'] },
  { id: 4, tone: 'tc', o: ['10:33:43', 'Mua 1, khớp ở 1.281,0', '1', '2'] },
];

function Bang({ ten, ghi, ...b }) {
  return <div class="board"><div class="board-head"><h3>{ten}</h3><span>{ghi}</span></div><NhatKy label={ten} {...b} /></div>;
}

export default function Boss06() {
  return (
    <BossShell so={6} bang={(v) => ({
      'x06-ban-thu-sau': <Bang ten="Sáu bản, chạy trên cùng một đoạn dữ liệu" ghi="Mô phỏng, lãi mỗi năm" cot={['Bản', 'In-sample', 'Out-of-sample', 'Cần 10%']} dong={BAN} />,
      'x06-thang-som': <Bang ten="Paper trading, 12 phiên đầu" ghi="Mô phỏng, triệu đồng" cot={['Phiên', 'Lãi lỗ', 'Cộng dồn']} dong={PAPER} cao={296} />,
      'x06-hai-so-lech': <Bang ten="Năm trong số 11 phiên lệch nhau" ghi="Mô phỏng, triệu đồng" cot={['Phiên', 'Paper trading', 'Backtest']} dong={LECH} />,
      'x06-nho-ma-lo': <Bang ten="Lãi trung bình mỗi lệnh" ghi="Mô phỏng, điểm" cot={['', 'Số lệnh', 'Mỗi lệnh']} dong={NHO} />,
      'x06-mua-hai-lan': <Bang ten="Log và số hợp đồng đang giữ" ghi="Mô phỏng" cot={['Giờ', 'Việc xảy ra', 'Hệ thống ghi', 'Công ty CK ghi']} dong={SAP} />,
    })[v.id] ?? null} />
  );
}
