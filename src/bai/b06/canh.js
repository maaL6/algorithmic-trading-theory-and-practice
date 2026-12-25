// Cảnh bài 6: bốn thuật toán đi qua chín bước, mỗi bước loại một kiểu tự lừa mình rồi trả về bước 1. Cuối cảnh: nếu giao vốn ngay thứ Hai thì sao.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { IDS, lai, laiNam, tienCuaBan, van } from './mo-phong.js';
import { SEED } from './seed.js';

export const GIAY = [4.5, 6.5, 5];
const V = van(SEED);
export const SO = Object.fromEntries(IDS.map((id) => { const v = V[id]; return [id, { 1: laiNam(v.hoSo), 4: laiNam(v.trong), 6: laiNam(v.ngoai), 7: lai(v.giay), 8: lai(v.nho) }]; })); // số đo ở từng bước
export const DUNG = { tho: 4, rong: 6, seu: 8 }; // bước mà số đo thành lỗ
export const TIEN = Object.fromEntries(IDS.map((id) => [id, tienCuaBan(V, [id], 0)])); // giao đủ 100 triệu từ thứ Hai
export const CUOI = Object.fromEntries(IDS.map((id) => [id, TIEN[id].at(-1)[1]])), PHIEN = TIEN.rua.length - 1;
// Mốc giờ của từng chặng đi, tính bằng giây của cả cảnh: tới bước nào, từ giây nào, tới giây nào.
const DI = [[4, 0.5, 1.7], [5, 4.8, 5.3], [6, 5.6, 6.1], [7, 7.7, 8.2], [8, 8.6, 9.1], [9, 9.8, 10.3]], VE = { tho: 2.7, rong: 6.8, seu: 9.8 };

export function khung(t) {
  const [i, s] = buocCua(GIAY, t), toi = DI.reduce((a, [n, tu, den]) => giua(a, n, em(doan(t, tu, den))), 1), xong = DI.reduce((a, [n, , den]) => (t >= den ? n : a), 1);
  return {
    i, buoc: Math.round(toi), phien: i === 2 ? Math.round(giua(0, PHIEN, doan(s, 0.5, 3.9))) : 0,
    con: IDS.map((id) => { const d = DUNG[id] ?? 99, ve = VE[id] ? em(doan(t, VE[id], VE[id] + 0.9)) : 0; return { id, o: giua(Math.min(toi, d), 1, ve), hong: xong >= d, ve, do: Math.min(xong, d) }; }),
  };
}
