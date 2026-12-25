// Cảnh bài 31: 300 bộ tham số là 300 đồng xu. Giữ đường cao nhất thì đường đó chỉ dốc lên ở đúng đoạn dùng để chọn nó, sang đoạn sau thì đi ngang.
// Bước 3: trợ lý chọn lại trên phần out-of-sample, và chuyện cũ lặp lại.
import { buocCua, doan, giua } from '../../core/nhip.js';
import { boKhoe, KIN, laiPhien, thiTruong, TONG, TRONG, xepHang } from './mo-phong.js';

export const GIAY = [5, 4.5, 5.5];
export const VAN = 1, N = 300; // lượt 1 của phần thử
export const MEP = [0, TRONG, TRONG + KIN, TONG];
const gia = thiTruong(VAN), BUOC = 5;
// Lãi cộng dồn (phần của vốn), 5 phiên một điểm cho nhẹ. Cộng đơn giản như phần thử.
export const DUONG = Array.from({ length: N }, (_, j) => {
  const l = laiPhien(gia, VAN, j), ds = [[0, 0]];
  let v = 0;
  for (let t = 0; t < TONG; t++) { v += l[t]; if ((t + 1) % BUOC === 0) ds.push([t + 1, v]); }
  return ds;
});
export const NHAT = xepHang(VAN, N)[0], KHOE = boKhoe(VAN, N);
export const TOP = KHOE.dau.map((x) => x.j), LO = KHOE.dau.filter((x) => x.kin < 0).length;
export const KY = xepHang(VAN, N).sort((a, b) => a.j - b.j); // lãi quy năm của từng bộ, theo thứ tự thử
export const CAO = Math.max(...[NHAT.j, KHOE.j].flatMap((j) => DUONG[j].map((p) => p[1])));
export const THAP = Math.min(...DUONG.map((d) => Math.min(...d.slice(0, TRONG / BUOC + 1).map((p) => p[1]))));

export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  const thu = i ? N : Math.max(1, Math.round(Math.exp(giua(0, Math.log(N), doan(s, 0.5, 4)))));
  let nhat = 0; for (let j = 1; j < thu; j++) if (KY[j].trong > KY[nhat].trong) nhat = j;
  return { i, thu, nhat, den: i === 0 ? TRONG : i === 1 ? giua(TRONG, TRONG + KIN, doan(s, 0.8, 3.4)) : giua(TRONG + KIN, TONG, doan(s, 1.4, 4.4)), chon: i === 2 ? doan(s, 0.2, 0.8) : 0 };
}
