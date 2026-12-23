import { BossShell } from '../../ui/boss-shell.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { num } from '../../core/format.js';
import { BA_CAP, NAM_CAP, SO_LUAT, VON_THANG } from './mo-phong.js';

function Bang({ ten, ghi, ...b }) {
  return <div class="board"><div class="board-head"><h3>{ten}</h3><span>{ghi}</span></div><NhatKy label={ten} {...b} /></div>;
}

export default function Boss05() {
  return (
    <BossShell so={5} bang={(v) => ({
      'x05-thuoc': <Bang ten="Kết quả của ba cặp tham số" ghi="Số liệu ví dụ" cot={['', 'Lãi', 'Max drawdown']} dong={BA_CAP.map((c) => ({ id: c.ten, o: [c.ten, `${num(c.lai)}%`, `−${num(c.sut)}%`] }))} />,
      'x05-so-luat': <Bang ten="Sharpe của bốn phiên bản" ghi="Số liệu ví dụ" cot={['Phiên bản', 'Training set', 'Validation set']} dong={SO_LUAT.map((c) => ({ id: c.n, o: [`${c.n} luật`, num(c.hl, 1), num(c.hc, 1)] }))} />,
      'x05-nam-cap': <Bang ten="Năm cặp tham số của đồng nghiệp" ghi="Số liệu ví dụ" cot={['Ngày', 'N (số ngày)', 'α (ngưỡng)']} dong={NAM_CAP.map((c) => ({ id: c.thu, o: [c.thu, num(c.N), `${num(c.a, c.a ? 1 : 0)}%`] }))} />,
      'x05-nguong': <Bang ten="Tài khoản đang giao dịch thật" ghi="Triệu đồng, số liệu ví dụ" cot={['Thời điểm', 'Vốn']} dong={VON_THANG.map((c) => ({ id: c.thang, o: [c.thang, num(c.von, 1)] }))} />,
    })[v.id] ?? null} />
  );
}
