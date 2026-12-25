// Cảnh bài 10: phí mỗi lần của phái sinh rẻ, nhưng quay nhiều lần thì cộng lại vẫn đắt. Rồi so A với B trên cùng một đường phí.
import { buocCua, doan, em } from '../../core/nhip.js';
import { banDuocTu, motNam, PHI, PHIEN_NAM, TT } from './mo-phong.js';

export const GIAY = [6, 4.5, 4.5];
export const A = TT[0], B = TT[1], NAM = { a: motNam('a', 'ps'), b: motNam('b', 'ps') };
const lanDau = banDuocTu(0), lanHai = banDuocTu(Math.floor(lanDau / 2));
// Một tuần có 10 buổi. Mỗi round trip là một đoạn [vào, ra]. Cổ phiếu phải chờ về; phái sinh thì A làm hai lần mỗi phiên.
export const TUAN = { cs: [[0, lanDau + 0.5], [lanDau + 0.5, lanHai + 0.5]], ps: Array.from({ length: (A.vong / PHIEN_NAM) * 5 }, (_, i) => [i, i + 0.9]) };
export const PHI_TUAN = { cs: TUAN.cs.length * PHI.cs, ps: TUAN.ps.length * PHI.ps };

export function khung(t) {
  const [i, s] = buocCua(GIAY, t), buoi = i ? 10 : 10 * doan(s, 0.4, 4.4);
  // roi: miếng phí của từng round trip đã rơi xuống chồng bao nhiêu phần, tính từ lúc round trip đó đóng.
  const roi = (ds) => ds.map(([, ra]) => (i ? 1 : em(doan(s, 0.4 + ra * 0.4, 0.9 + ra * 0.4))));
  return { i, buoi, roi: { cs: roi(TUAN.cs), ps: roi(TUAN.ps) }, a: i === 0 ? 0 : i === 1 ? A.vong * doan(s, 0.4, 3.4) : A.vong, b: i === 2 ? B.vong * doan(s, 0.8, 3) : 0, mo: i === 2 ? em(doan(s, 0.1, 0.7)) : 0 };
}
