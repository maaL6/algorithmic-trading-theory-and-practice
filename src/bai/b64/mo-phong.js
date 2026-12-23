// Hai việc của người vận hành: chọn tham số trước giờ mở cửa, và quyết định khi có chuyện trong phiên.
// Thuật toán SMA dùng lại của bài 61. Tiền tính bằng điểm, một điểm là 100.000 đồng.
import { rng } from '../../core/rng.js';
import { chayNgay, duongGia, NGAY } from '../b61/mo-phong.js';
import { TRUC_CHU, VIEC } from './chu.js';

export const CAT = 3, PHI = 1, SO_NGAY = 240, VONG = 3;
export const CO_N = [200, 500, 2000], CO_TP = [3, 4, 5, 10], KIEU = ['khong', 'co'];
const NGHIENG = 0.03; // phần mười điểm mỗi tick; mỗi chặng dài 3.000 tới 7.000 tick rồi đảo chiều

function troi(hat) {
  const r = rng(hat * 7 + 5);
  let h = r() < 0.5 ? 1 : -1, het = 3000 + Math.floor(r() * 4000);
  return (t) => { if (t >= het) { h = -h; het = t + 3000 + Math.floor(r() * 4000); } return h * NGHIENG; };
}
export const ngay = (kieu, k) => duongGia(20_000 + k, NGAY, kieu === 'co' ? troi(k + 1) : null);

// Chạy 240 ngày cho mọi ô. Mất cỡ một giây nên kết quả được ghi sẵn ở BANG; bài kiểm tính lại từ đầu và so.
export function tinhBang(soNgay = SO_NGAY) {
  const ra = {};
  for (const kieu of KIEU) {
    const ds = Array.from({ length: soNgay }, (_, k) => ngay(kieu, k));
    ra[kieu] = CO_N.map((n) => CO_TP.map((tp) => {
      let so = 0, thang = 0, lai = 0;
      for (const g of ds) for (const v of chayNgay(g, { n, loi: tp * 10, lo: CAT * 10, vong: VONG })) { so++; lai += v.lai; thang += v.lai > PHI * 10; }
      return [so, thang, lai];
    }));
  }
  return ra;
}
// [số vòng, số vòng thắng sau phí, tổng lãi chưa trừ phí tính bằng phần mười điểm]
export const BANG = {
  khong: [[[720, 363, 192], [720, 313, 295], [720, 270, 32], [698, 177, 519]], [[720, 365, 303], [720, 305, -265], [720, 260, -800], [702, 165, -1791]], [[719, 351, -499], [717, 293, -1033], [713, 259, -749], [647, 175, 386]]],
  co: [[[720, 233, -7657], [720, 184, -8779], [720, 168, -8225], [720, 148, -2444]], [[720, 232, -7734], [720, 190, -8373], [720, 168, -8250], [718, 152, -1963]], [[709, 389, 2127], [709, 372, 4738], [704, 375, 8747], [669, 344, 21696]]],
};
export const hoaVon = (tp, cat = CAT, phi = PHI) => (cat + phi) / (cat + tp);
export function ketQua(kieu, n, tp) {
  const [so, thang, lai] = BANG[kieu][CO_N.indexOf(n)][CO_TP.indexOf(tp)];
  return { so, thang: thang / so, moiVong: lai / 10 / so - PHI, moiNgay: (lai / 10 - so * PHI) / SO_NGAY };
}
// Phải có ít nhất bao nhiêu phần ngày "có hướng" thì bộ này mới hòa vốn?
export function phanNgay(n, tp) {
  const a = ketQua('khong', n, tp).moiNgay, b = ketQua('co', n, tp).moiNgay;
  return b <= 0 ? null : -a / (b - a);
}
export const MOI_BO = KIEU.flatMap((k) => CO_N.flatMap((n) => CO_TP.map((tp) => `${k}-${n}-${tp}`)));

// ------------------------------------------------------------ Phần giám sát, năm tình huống
// Mỗi kết quả là tổng các khoản kể trong lời ở chu.js, tính bằng điểm, để bài kiểm cộng lại được.
export { VIEC };
const DIEM = [
  { id: 'sotruot', gio: '10:20', dung: 'yen', kq: { yen: [-3], dung: [-2.2], tay: [-2.2, -5] } },
  { id: 'cholenh', gio: '10:56', dung: 'yen', kq: { yen: [-3.3], dung: [-3.3, -2], tay: [-3.3, -4] } },
  { id: 'treo', gio: '13:40', dung: 'dung', kq: { yen: [-14], dung: [-6], tay: [-6, -4] } },
  { id: 'lechso', gio: '14:05', dung: 'dung', kq: { yen: [-8], dung: [1], tay: [1, -3] } },
  { id: 'cuoingay', gio: '14:36', dung: 'dung', kq: { yen: [-8.4], dung: [3.4], tay: [3.4, -4] } },
];
export const TRUC = DIEM.map(({ kq, ...x }) => {
  const c = TRUC_CHU[x.id];
  return { ...x, log: c.log, cty: c.cty, hoi: c.hoi, kq: Object.fromEntries(Object.entries(kq).map(([v, ds]) => [v, [ds, c.kq[v]]])) };
});
export const cong = (ds) => Math.round(ds.reduce((s, x) => s + x, 0) * 10) / 10;
export const diemCua = (i, v) => cong(TRUC[i].kq[v][0]);
export const tongTruc = (chon) => cong(chon.map((v, i) => diemCua(i, v)));
