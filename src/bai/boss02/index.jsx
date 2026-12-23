import { BossShell } from '../../ui/boss-shell.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { num, signed } from '../../core/format.js';
import { BAI_DANG, GIA_LUOI, HAI_DOAN, LENH, LUOI, MA_G, NGUONG_BAI } from './du-lieu.js';

function Bang({ ten, ghi, ...b }) {
  return <div class="board"><div class="board-head"><h3>{ten}</h3><span>{ghi}</span></div><NhatKy label={ten} {...b} /></div>;
}

export default function Boss02() {
  return (
    <BossShell so={2} bang={(v) => ({
      'x02-khop-dat': <Bang ten="Năm lệnh gần nhất" ghi="Mô phỏng" cot={['Lúc có tín hiệu', 'Khớp mua', 'Bán', 'Lãi trước phí']} dong={LENH.map(([a, b, c], i) => ({ id: i, o: [num(a, 1), num(b, 1), num(c, 1), `${signed(c - b, 1)} điểm`] }))} />,
      'x02-bai-dang': <Bang ten="Chín phiên gần nhất của mã K" ghi="Mô phỏng" cot={['Phiên', 'Giá trong phiên', 'Số bài nhắc tới K']} dong={BAI_DANG.map(([g, n], i) => ({ id: i, tone: n > NGUONG_BAI ? 'tc' : undefined, o: [String(i + 1), `${signed(g, 1)}%`, num(n)] }))} />,
      'x02-ra-khoi-luoi': <Bang ten={`Bốn lệnh short, giá đang ở ${num(GIA_LUOI)}`} ghi="Mô phỏng" cot={['Giá short', 'Lỗ (điểm)', 'Lỗ (triệu đồng)']} dong={LUOI.map((g) => ({ id: g, o: [num(g), num(GIA_LUOI - g), num((GIA_LUOI - g) / 10, 1)] }))} />,
      'x02-doi-kieu': <Bang ten="Luật momentum trên hợp đồng VN30" ghi="Mô phỏng" cot={['Giai đoạn', 'Giá', 'Kết quả lệnh', 'Triệu đồng']} dong={HAI_DOAN.map(([d, a, b, t, lt, h, lh]) => ({ id: d, o: [d, `${num(a)} tới ${num(b)}`, `${t} thắng, ${h} thua`, signed(t * lt - h * lh)] }))} />,
      'x02-re-gia': <Bang ten="Số liệu của mã G" ghi="Mô phỏng" cot={['', 'Năm ngoái', 'Năm nay']} dong={[['Lãi mỗi cổ phiếu (đồng)', num(MA_G.cu), num(MA_G.moi)], ['P/E bot đang dùng', num(MA_G.gia / MA_G.cu), 'chưa tính lại']].map((o, i) => ({ id: i, o }))} />,
    })[v.id] ?? null} />
  );
}
