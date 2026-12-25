// Cảnh bài 27: mean reversion chạy trên bảng 16 dòng, lãi nhờ hai giá sai. Kéo giá sai về chỗ đúng thì cũng những luật đó ra lỗ.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { BANG, BANG_DUNG, LECH_VAO, NGUON_HAI, PHI } from './mo-phong.js';

export const GIAY = [5.5, 5, 5.5], GO = 6, VUOT = 8, THIEU = 3; // GO: dòng gõ sai giá. VUOT: dòng cao hơn trần. THIEU: phút không có dòng nào
// Từng lệnh của mean reversion, cùng luật với chay() trong mo-phong.js (bai.test.js so tổng hai bên).
export function tungLenh(gia) {
  const ra = [];
  for (let i = 3; i < gia.length - 1; i++) {
    const m = (gia[i - 1] + gia[i - 2] + gia[i - 3]) / 3, h = gia[i] < m - LECH_VAO ? 1 : gia[i] > m + LECH_VAO ? -1 : 0;
    if (h) ra.push({ i, vao: gia[i], dong: gia[i + 1], lai: h * (gia[i + 1] - gia[i]) - PHI });
  }
  return ra;
}
export const LENH = tungLenh(BANG.map((d) => d.gia)), LENH_DUNG = tungLenh(BANG_DUNG.map((d) => d.gia));
export const cong = (ds, den) => ds.filter((l) => l.i + 1 <= den + 1e-9).reduce((s, l) => s + l.lai, 0);

// diem: mười sáu dòng, x là thứ tự trên hình, o là độ rõ (dòng trùng mờ đi, phút thiếu hiện ra). den: vẽ tới dòng thứ mấy. chay: thuật toán đã chạy tới đâu.
export function khung(t) {
  const [i, s] = buocCua(GIAY, t), n = BANG.length - 1;
  const gia = i < 2 ? 0 : em(doan(s, 0.4, 1.4)), cho = i < 2 ? 0 : em(doan(s, 1.5, 2.4));
  const diem = BANG.map((d, k) => ({ id: d.id, x: giua(k, d.that, cho), gia: giua(d.gia, NGUON_HAI[d.that][0], gia), o: d.id === 4 ? 1 - cho : 1 }));
  if (cho > 0) diem.push({ id: 100, x: THIEU, gia: NGUON_HAI[THIEU][0], o: cho });
  const den = i ? n : giua(0, n, doan(s, 0.5, 4)), chay = i < 2 ? den : giua(0, n, doan(s, 2.7, 4.5)), lenh = i < 2 ? LENH : LENH_DUNG;
  return { i, diem: diem.sort((a, b) => a.x - b.x || a.id - b.id), den, chay, soi: i === 1 ? em(doan(s, 0.4, 1)) : 0, dung: i === 1 ? em(doan(s, 1.6, 2.8)) : 0, sua: gia, tong: cong(lenh, chay) };
}
