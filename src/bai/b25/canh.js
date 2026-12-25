// Cảnh bài 25: từng lần tương tự rơi xuống thành đống. Độ lệch thật chỉ nửa phần trăm, còn mỗi lần văng xa vài phần trăm, nên 20 lần đầu chỉ sai hướng.
// Bước 3: làm lại ở 1.000 thị trường, xem số trung bình co lại quanh sự thật khi có thêm dữ liệu.
import { buocCua, doan, em, giua, ra } from '../../core/nhip.js';
import { LECH, MOC, quanSat, SEED, SO_TT, tb } from './mo-phong.js';

export const GIAY = [4.5, 4.5, 6];
export const N1 = MOC[1], N2 = MOC[3];
export const D = quanSat(SEED, -LECH);
export const TB = [tb(D, N1), tb(D, N2)], TANG = D.slice(0, N1).filter((x) => x > 0).length;
export const RONG = 13, O3 = 0.2, KY3 = 3; // bước 1 và 2: trục ±13%, mỗi cột 1%. Bước 3: trục ±3%, mỗi cột 0,2%
export const LUOI = [N1, 28, 40, 55, 75, MOC[2], 140, 200, 280, 380, N2];
let nho = null;
// Ở mỗi mốc: bao nhiêu thị trường có số trung bình rơi vào từng cột. Đã lật dấu để bên trái luôn là đúng hướng.
export function nghin() {
  if (nho) return nho;
  const n = Math.round((2 * KY3) / O3), cot = LUOI.map(() => new Array(n).fill(0)), sai = LUOI.map(() => 0);
  for (let s = 1; s <= SO_TT; s++) {
    const mu = s % 2 ? LECH : -LECH, d = quanSat(s + 5000, mu, N2);
    let tong = 0, j = 0;
    d.forEach((x, i) => { tong += x; if (LUOI[j] === i + 1) { const v = (tong / (i + 1)) * (mu < 0 ? 1 : -1); cot[j][Math.min(n - 1, Math.max(0, Math.floor((v + KY3) / O3)))]++; if (v > 0) sai[j]++; j++; } });
  }
  return (nho = { cot, sai });
}
export function khung(t) {
  const [i, s] = buocCua(GIAY, t), K = nghin();
  const n = i === 0 ? N1 * doan(s, 0.4, 3.4) : i === 1 ? Math.exp(giua(Math.log(N1), Math.log(N2), doan(s, 0.4, 3.4))) : N2, dem = Math.round(n);
  const c = LUOI.indexOf(MOC[2]), g = i < 2 ? 0 : s < 3 ? c * em(doan(s, 1.8, 2.8)) : giua(c, LUOI.length - 1, em(doan(s, 3.6, 5))), a = Math.floor(g), b = Math.min(a + 1, LUOI.length - 1), p = g - a;
  return { i, n: dem, tb: dem ? tb(D, dem) : 0, moc: Math.round(giua(LUOI[a], LUOI[b], p)), cot: K.cot[a].map((v, j) => giua(v, K.cot[b][j], p)), sai: giua(K.sai[a], K.sai[b], p) / SO_TT, len: i < 2 ? 0 : ra(doan(s, 0.2, 1.1)) };
}
