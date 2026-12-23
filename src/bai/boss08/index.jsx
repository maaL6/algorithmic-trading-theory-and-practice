import { BossShell } from '../../ui/boss-shell.jsx';
import { NhatKy } from '../../ui/hinh.jsx';

const THUOC = [
  { id: 'x', o: ['X', 'Giữ cổ phiếu', '26%', '34%'] },
  { id: 'y', o: ['Y', 'Market-neutral', '8%', '4%'] },
];
const DAO = [
  { id: 'p', o: ['P', '28%', '25%'] },
  { id: 'q', o: ['Q', '13%', '8%'] },
];
const HOSO = [
  { id: 'z', o: ['Z', '6', '5', '83%'] },
  { id: 'w', o: ['W', '2.000', '1.100', '55%'] },
];
const DU = [200, 260, 221, 234, 208, 300, 252, 290].map((v, i) => ({ id: i, o: [String(i + 1), String(v)] }));

function Bang({ ten, ...b }) {
  return <div class="board"><div class="board-head"><h3>{ten}</h3><span>Số liệu giả định</span></div><NhatKy label={ten} {...b} /></div>;
}

export default function Boss08() {
  return (
    <BossShell so={8} bang={(v) => ({
      'x08-hai-thuoc': <Bang ten="Tháng 1: hai hồ sơ xin 100 triệu" cot={['Hồ sơ', 'Cách làm', 'Lãi', 'Benchmark']} dong={THUOC} />,
      'x08-cung-dao-dong': <Bang ten="Tháng 3: dao động tối đa 16%" cot={['Thuật toán', 'Lãi mỗi năm', 'Độ dao động']} dong={DAO} />,
      'x08-hai-tram-ho-so': <Bang ten="Tháng 5: hai trong số 200 hồ sơ" cot={['Hồ sơ', 'Số lệnh', 'Thắng', 'Win rate']} dong={HOSO} />,
      'x08-tim-sut': <Bang ten="Số dư cuối tháng, triệu đồng" cot={['Tháng', 'Số dư']} dong={DU} />,
    })[v.id] ?? null} />
  );
}
