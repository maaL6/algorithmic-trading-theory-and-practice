import { BossShell } from '../../ui/boss-shell.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { num, pct, signed, signedPct } from '../../core/format.js';
import { HO_SO, LENH, TRE, VONG, lai } from './mo-phong.js';

function Bang({ ten, ghi, ...b }) {
  return <div class="board"><div class="board-head"><h3>{ten}</h3><span>{ghi}</span></div><NhatKy label={ten} {...b} /></div>;
}
const tong = TRE.reduce((s, [, v]) => s + v, 0);

export default function Boss04() {
  return (
    <BossShell so={4} bang={(v) => ({
      'x04-ba-ho-so': <Bang ten="Ba hồ sơ xin vốn" ghi="Số liệu ví dụ" cot={['Người viết', 'Số bộ đã thử', 'Lãi in-sample', 'Số lần chạy out-of-sample', 'Lãi out-of-sample']}
        dong={HO_SO.map((h) => ({ id: h.ten, o: [h.ten, num(h.bo), pct(h.thu), num(h.mo), h.rieng === null ? 'chưa chạy' : pct(h.rieng)] }))} />,
      'x04-nhat-ky-dep': <Bang ten="Năm round trip trong log lệnh" ghi="Giá ví dụ, tính bằng điểm" cot={['Lần', 'Giá mua', 'Giá mở cửa phút sau', 'Giá bán', 'Giá mở cửa phút sau đó']}
        dong={VONG.map((l, i) => ({ id: i, o: [num(i + 1), num(l.mua, 1), num(l.sauMua, 1), num(l.ban, 1), num(l.sauBan, 1)] }))} />,
      'x04-khop-hut': <Bang ten="Backtest và tài khoản nhỏ" ghi="Số liệu ví dụ" cot={['', 'Backtest', 'Tài khoản nhỏ']}
        dong={[{ id: 'dat', o: ['Số lệnh đã đặt', num(1000), num(100)] }, { id: 'khop', o: ['Số lệnh khớp', num(660), num(51)] }, { id: 'lai', o: ['Lãi mỗi lệnh khớp', signedPct(0.003, 1), signedPct(-0.001, 1)] }]} />,
      'x04-lenh-vang': <Bang ten="Năm lệnh giữa tháng 3" ghi="Giá ví dụ" cot={['Ngày mua', 'Mua ở giá', 'Bán ở giá', 'Số cổ phiếu', 'Lãi lỗ (đồng)']}
        dong={LENH.map((l) => ({ id: l.ngay, tone: lai(l) < 0 ? 'down' : undefined, o: [l.ngay, num(l.mua), num(l.ban), num(l.kl), signed(lai(l), 0)] }))} />,
      'x04-mot-giay': <Bang ten="Từ lúc có giá tới lúc lệnh lên sàn" ghi="Số đo ví dụ" cot={['Chặng', 'Mất bao lâu']}
        dong={[...TRE.map(([ten, v]) => ({ id: ten, o: [ten, `${num(v, 2)} giây`] })), { id: 'tong', o: ['Cộng lại', `${num(tong, 2)} giây`] }]} />,
    })[v.id] ?? null} />
  );
}
