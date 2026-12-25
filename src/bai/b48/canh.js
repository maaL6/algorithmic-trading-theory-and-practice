// Cảnh bài 48: mười lần khớp dồn thành một dòng. Khối lượng xếp chồng lên nhau nên còn đủ, còn các mức giá thì chỉ giữ lại giá cuối.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { BANG, CUA_SO, gop } from './mo-phong.js';

export const GIAY = [5, 5, 6];
// Mỗi lần khớp đứng ở đâu khi gộp theo cửa sổ w giây: giờ và giá của dòng nó thuộc về, và phần khối lượng nằm dưới nó.
export const cho = Object.fromEntries(CUA_SO.map((w) => {
  const nhom = gop(w), chong = new Map();
  return [w, BANG.map((d) => { const t = Math.ceil(d.t / w) * w, duoi = chong.get(t) ?? 0; chong.set(t, duoi + d.kl); return { t, gia: nhom.find((n) => Math.abs(n.t - t) < 1e-9).gia, duoi }; })];
}));
const GOC = BANG.map((d) => ({ t: d.t, gia: d.gia, duoi: 0 }));
const LUC = [[0.4, 1.2], [1.9, 2.7], [3.4, 4.4]]; // bước 3 thu cửa sổ dần: 1 giây, 0,5 giây, 0,25 giây
export const demDong = (w) => gop(w).length, caoNhat = (w) => Math.max(...gop(w).map((d) => d.gia));

// gio: đang ở giây thứ mấy của hai giây đó. p: đã dồn tới chỗ mới chưa. w: cửa sổ gộp, null là chưa gộp.
export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  let tu = GOC, den = GOC, p = 1, w = null;
  if (i === 1) { p = em(doan(s, 0.6, 2.4)); den = cho[2]; w = p > 0 ? 2 : null; }
  if (i === 2) { const n = LUC.filter(([a]) => s >= a).length; tu = cho[CUA_SO[Math.max(0, n - 1)]]; den = cho[CUA_SO[n]]; p = n ? em(doan(s, ...LUC[n - 1])) : 1; w = CUA_SO[n]; }
  return { i, gio: i ? 2 : giua(0, 2, doan(s, 0.5, 4)), p, w, diem: BANG.map((d, j) => ({ t: giua(tu[j].t, den[j].t, p), gia: giua(tu[j].gia, den[j].gia, p), duoi: giua(tu[j].duoi, den[j].duoi, p), kl: d.kl })) };
}
