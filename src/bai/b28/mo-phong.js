// Buổi sáng 9:00–11:30 của một hợp đồng VN30, tính từng giây. Giá và hai lần đứt mạng là mô phỏng.
import { normal, rng } from '../../core/rng.js';
import { CHU_HAN } from './chu.js';

export const GIAY = 9000;            // 150 phút
export const HOM_QUA = 1250;         // giá cuối cùng còn trong cache từ chiều hôm trước
export const NHIP = 2;               // trung bình bao nhiêu giây có một giá mới, tr. 187 (bản tiếng Anh: p. 179)
export const DUT = [[0, 170], [4295, 4700]]; // 9:00:00–9:02:50 và 10:11:35–10:18:20
export const TRE_HAI = 3;            // nguồn thứ hai chậm 3 giây
export const HAN = [0.5, 1, 2, 5, 10, 30, 60, 300, 600, 3600, 86400]; // các mức TTL, giây
const DEM = 18.25 * 3600;            // từ 14:45 hôm trước tới 9:00

export const dut = (t) => DUT.some(([a, b]) => t >= a && t < b);

// Giá thật từng giây: mở cửa 1.215, trôi nhẹ, rơi khoảng 12 điểm đúng lúc mạng đứt lần hai.
export function buoiSang(seed = 28) {
  const r = rng(seed), gia = new Float64Array(GIAY + 1);
  gia[0] = 1215;
  for (let t = 1; t <= GIAY; t++) gia[t] = gia[t - 1] + 0.055 * normal(r) - (t >= 4310 && t < 4670 ? 12 / 360 : 0);
  // Lúc nào có giá mới bay tới máy (khi mạng còn sống).
  const toi = [];
  for (let t = 0; ;) { t -= NHIP * Math.log(1 - r()); if (t > GIAY) break; if (!dut(t)) toi.push(t); }
  return { gia, toi };
}
export const giaLuc = (S, t) => (t < 0 ? HOM_QUA : S.gia[Math.floor(t)]);

// Mỗi phút thuật toán hỏi giá một lần. Mỗi lần rơi vào một trong bốn loại.
//   tuoi: giá còn hạn và mạng còn sống; chet: giá còn hạn nhưng mạng đã đứt, giá không còn đổi nữa;
//   hai: giá hết hạn và hỏi được nguồn thứ hai; mu: giá hết hạn, thuật toán không biết giá.
export function chaySang(S, han, coHai) {
  const o = [];
  let j = 0;
  for (let p = 0; p < GIAY / 60; p++) {
    const t = p * 60 + 0.5;
    while (j < S.toi.length && S.toi[j] <= t) j++;
    const luc = j ? S.toi[j - 1] : -DEM, that = giaLuc(S, t);
    const co = giaLuc(S, luc), con = t - luc <= han, dangDut = dut(t);
    const loai = con ? (dangDut ? 'chet' : 'tuoi') : coHai ? 'hai' : 'mu';
    const dung = loai === 'mu' ? null : loai === 'hai' ? giaLuc(S, Math.max(0, t - TRE_HAI)) : co;
    o.push({ p, loai, dangDut, that, tam: co, dung, lech: dung === null ? 0 : Math.abs(dung - that) });
  }
  const dem = (f) => o.filter(f).length;
  return {
    o, chet: dem((x) => x.loai === 'chet'), hai: dem((x) => x.loai === 'hai'), mu: dem((x) => x.loai === 'mu'),
    muOan: dem((x) => x.loai === 'mu' && !x.dangDut), tuoi: dem((x) => x.loai === 'tuoi'),
    lechNhat: Math.max(...o.map((x) => x.lech)),
  };
}
export const giayDut = DUT.reduce((s, [a, b]) => s + b - a, 0);
export const DO_PHU = 1 - giayDut / GIAY;
// Mức nào là đạt: không lần nào dùng giá lệch quá 3 điểm, và thiếu giá dưới 5 lần lúc mạng vẫn tốt.
export const dat = (k) => k.lechNhat <= 3 && k.muOan < 5;
// Đổi sang 300 buổi sáng ngẫu nhiên khác, mỗi mức 10 giây, 30 giây, 1 phút đạt ở ít nhất chừng này buổi (bai.test.js tính lại).
export const SO_BUOI = 300, DAT_IT_NHAT = 298;

// Tính bằng công thức: giá mới về ngẫu nhiên, trung bình 2 giây một lần, thì xác suất hỏi mà gặp giá quá hạn.
export const xsQuaHan = (han) => Math.exp(-han / NHIP);
export const chuHan = (s) => (s < 60 ? CHU_HAN.giay(s) : s < 3600 ? CHU_HAN.phut(s / 60) : CHU_HAN.gio(s / 3600));
export const HAN_PHIEU = { nua: 0.5, muoi: 10, phut: 600, ngay: 86400 };
