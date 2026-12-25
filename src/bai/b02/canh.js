// Cảnh bài 2: 60 đồng xu vào lệnh thay thuật toán. Sau 10 lệnh có đồng xu thắng 80% như A. Sau 1.000 lệnh chùm đường khép lại quanh 50%, và B nằm ngoài chùm.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { rng } from '../../core/rng.js';
import { binomTail } from '../../core/stats.js';

export const GIAY = [4.5, 4.5, 5];
export const A = { n: 10, thang: 8 }, B = { n: 1000, thang: 540 }; // hai thuật toán ở đầu bài
export const SO = 60, HAT = 53; // seed cho số đồng xu giống A và giống B gần đúng tỷ lệ tính bằng công thức
const MOC = [1]; while (MOC.at(-1) < B.n) MOC.push(Math.min(B.n, Math.max(MOC.at(-1) + 1, Math.round(MOC.at(-1) * 1.05))));
// Mỗi đồng xu là một đường: win rate tính tới lệnh thứ n, chỉ giữ các mốc thưa dần cho nhẹ.
export const XU = Array.from({ length: SO }, (_, j) => {
  const r = rng(HAT * 1000 + j), ds = [];
  for (let i = 1, w = 0, k = 0; i <= B.n; i++) { w += r() < 0.5 ? 1 : 0; if (MOC[k] === i) { ds.push([i, w / i]); k++; } }
  return ds;
});
const luc = (d, n) => d.find((p) => p[0] === n)[1];
export const GIONG_A = XU.map((d) => luc(d, A.n) >= A.thang / A.n), GIONG_B = XU.map((d) => luc(d, B.n) >= B.thang / B.n);
export const dem = (x) => x.filter(Boolean).length;
export const NGHIN = { a: Math.round(1000 * binomTail(A.n, A.thang, 0.5)), b: Math.round(1000 * binomTail(B.n, B.thang, 0.5)) };

export function khung(t) {
  const [i, s] = buocCua(GIAY, t), l = Math.log, z = i === 2 ? em(doan(s, 0.4, 2)) : 0;
  return {
    i, z, n: Math.exp(i === 0 ? giua(0, l(A.n), doan(s, 0.4, 2.8)) : i === 1 ? giua(l(A.n), l(B.n), em(doan(s, 0.4, 3.6))) : l(B.n)),
    a: i ? 1 : doan(s, 2.9, 3.4), b: i === 2 ? doan(s, 2.3, 2.9) : 0,
    // khung nhìn: hai mép trục đứng và mép trái trục ngang. Bước 3 phóng to đoạn cuối.
    y: [giua(0, 0.44, z), giua(1, 0.56, z)], x0: Math.exp(giua(0, l(300), z)),
  };
}
