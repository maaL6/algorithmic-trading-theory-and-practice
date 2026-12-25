// Cảnh bài 49: 100 mã ngẫu nhiên vẫn có gần 40 mã đi xa. Muốn biết khoản lãi có dựa vào thứ tự các phiên không thì xáo các phiên như xáo bài rồi chạy lại luật.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { shuffled } from '../../core/rng.js';
import { chayLuat, chiaCot, cuoi, duong, loai, LUAT, PHIEN, THAT, TRAM, xao } from './mo-phong.js';

export const GIAY = [4.5, 6, 5];
export const MA = 'FPT', KIEU = 'mot'; // cổ phiếu và luật đầu tiên trong phần thử
export const GIA = TRAM.map(duong), LOAI = TRAM.map(loai);
const R = THAT[MA], N = R.length, thuTu = Array.from({ length: N }, (_, i) => i);
// Giá thật rồi hai lần xáo đầu tiên của phần thử (seed 1 và 2). cho[j]: phiên j của giá thật nằm ở chỗ thứ mấy.
export const LAN = [thuTu, shuffled(thuTu, 1), shuffled(thuTu, 2)].map((tt) => {
  const r = tt.map((j) => R[j]), cho = []; tt.forEach((j, i) => { cho[j] = i; });
  // giu[i]: phiên ở chỗ thứ i có được giữ cổ phiếu không, tức là phiên ngay trước nó thỏa luật.
  return { r, cho, giu: r.map((_, i) => i > 0 && LUAT[KIEU](r, i - 1)), gia: duong(r), lai: chayLuat(r, KIEU).lai };
});
export { N, PHIEN, R };
export const CUOI = cuoi(R);
let nho = null;
export const kqXao = () => (nho ??= (() => { const x = xao(MA, KIEU); return { ...x, cot: chiaCot(x) }; })());

export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  const x1 = em(doan(s, 1.4, 2.7)), x2 = em(doan(s, 3.8, 5.1));
  return { i, den: i ? 1 : doan(s, 0.4, 3.1), mau: i ? 1 : doan(s, 3.2, 3.7), tu: i === 1 && s >= 3.8 ? 1 : 0, p: i === 1 ? (s >= 3.8 ? x2 : x1) : 0, xao: i === 2 ? giua(0, 1, doan(s, 0.8, 3.6)) : 0 };
}
