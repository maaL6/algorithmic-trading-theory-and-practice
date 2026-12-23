// Một năm 250 lệnh của một thuật toán có lợi thế mỏng, và bảy lần người chủ muốn thò tay vào.
// Mọi con số ở đây là giả định của bài học, không lấy từ sách. Đơn vị: triệu đồng.
import { normal, rng } from '../../core/rng.js';

export const N = 250, LOI_THE = 0.1, PHI = 0.06, DOAN = 10; // lãi trung bình mỗi lệnh, phí khi tắt máy rồi tự đặt ngược, mỗi lần can thiệp ảnh hưởng 10 lệnh
export const MDD = 8, NGUONG = 12; // ngưỡng dừng bằng 1,5 lần mức sụt sâu nhất lúc kiểm thử
export const HONG = -0.25; // sau khi chạm ngưỡng, cả hai chiều đều lỗ trung bình chừng này mỗi lệnh
export const KET = { tat: -0.5, dao: -1.5, ghi: -4, nho: -4 }; // vị thế kẹt: mỗi cách xử lý mất bao nhiêu
export const SEED = 30;

// tai: đã chạy bao nhiêu lệnh thì chuyện này xảy ra. loai: cam (cảm tính), do (đo được), hong (hỏng thật).
export const SU = [
  { id: 'tin', tai: 20, loai: 'cam' }, { id: 'ba', tai: 64, loai: 'cam' }, { id: 'dinh', tai: 75, loai: 'cam' }, { id: 'ket', tai: 92, loai: 'hong' },
  { id: 'dao-han', tai: 110, loai: 'do' }, { id: 'chat', tai: 145, loai: 'cam' }, { id: 'nguong', tai: 200, loai: 'hong' },
];
export const CHON = ['tat', 'dao', 'ghi', 'nho'];
const CUOI = SU[SU.length - 1];
// Cái giá trung bình của hai kiểu sai ở lần chạm ngưỡng: máy còn tốt mà dừng, và máy hỏng mà vẫn chạy tới cuối năm.
export const DUNG_OAN = LOI_THE * (N - CUOI.tai), CHAY_LIEU = -HONG * (N - CUOI.tai);

export function motNam(seed) {
  const r = rng(seed);
  return Array.from({ length: N }, (_, i) => (i < CUOI.tai ? LOI_THE : HONG) + normal(r));
}

// Kết quả của từng lệnh sau khi người chủ đã chọn. Mới chọn tới đâu thì chạy tới chuyện kế tiếp.
export function chay(x, chon) {
  const den = SU[chon.length]?.tai ?? N, l = x.slice(0, den);
  SU.slice(0, chon.length).forEach((s, k) => {
    const c = chon[k];
    if (s.id === 'ket') { l[s.tai] += KET[c]; return; }
    const tan = s.id === 'nguong' ? N : s.tai + DOAN;
    for (let i = s.tai; i < tan; i++) {
      if (c === 'tat') l[i] = 0;
      if (c === 'dao') l[i] = s.id === 'nguong' ? -(x[i] - HONG) + HONG : -x[i] - PHI;
    }
  });
  return l;
}
export const congDon = (l) => { const o = [0]; for (const v of l) o.push(o[o.length - 1] + v); return o; };
export const tong = (l, a = 0, b = l.length) => l.slice(a, b).reduce((s, v) => s + v, 0);
export const sut = (cum) => Math.max(...cum) - cum[cum.length - 1];

export const mau = (cam, hong) => SU.map((s) => (s.loai === 'hong' ? hong : cam));
export const MAU = { quyTrinh: mau('ghi', 'tat'), tat: mau('tat', 'tat'), dao: mau('dao', 'tat'), ke: mau('ghi', 'ghi') };
// Lệnh sạch: lệnh chạy đúng như máy đặt, còn dùng được để chấm thuật toán.
export const lenhBan = (chon) => SU.reduce((s, e, k) => s + (e.loai !== 'hong' && (chon[k] === 'tat' || chon[k] === 'dao') ? DOAN : e.id === 'nguong' && chon[k] === 'dao' ? N - e.tai : 0), 0);

// 1.000 năm khác, cùng bảy chuyện ấy. hon: số năm kết quả tốt hơn bàn làm theo quy trình.
export const SO_NAM = 1000;
export function nhieuNam(chon) {
  let s = 0, hon = 0;
  for (let i = 1; i <= SO_NAM; i++) {
    const x = motNam(i), a = tong(chay(x, chon)), b = tong(chay(x, MAU.quyTrinh));
    s += a; if (a > b + 1e-9) hon++;
  }
  return { tb: s / SO_NAM, hon };
}
