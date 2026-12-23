// Một phiên 240 phút của nhà tạo lập trên hợp đồng VN30. Đơn vị là điểm chỉ số, mỗi lần khớp 1 hợp đồng.
// Mỗi phút có thể có một khách bán và một khách mua. Khách chịu lệch khỏi giá giữa một đoạn ngẫu nhiên,
// nên chào cách d điểm thì khớp với xác suất A × e^(−k × d). A, k, sigma, troi là giả định dạy học.
import { normal, rng } from '../../core/rng.js';
import { mean } from '../../core/stats.js';

export const GIUA = 1700;   // giá giữa lúc mở cửa
export const PHI = 0.43;    // điểm, trọn một vòng mua rồi bán, khớp số ở hien-nay-1.js
export const DIEM_DONG = 100_000;
export const PHUT = 240;
export const SO_PHIEN = 400;
export const KHONG_CHAN = 999;
// em: phiên yên ắng, dong: phiên biến động mạnh nhưng không có hướng, chieu: phiên một chiều, người mua gấp bốn người bán.
export const PHIEN = {
  em: { A: 0.3, k: 3, sigma: 0.3, troi: 0, mua: 1, ban: 1 },
  dong: { A: 0.5, k: 1, sigma: 1.2, troi: 0, mua: 1, ban: 1 },
  chieu: { A: 0.35, k: 2, sigma: 0.5, troi: 0.1, mua: 1.6, ban: 0.4 },
};
// Phiên đem ra xem là một trong 400 phiên, chọn vì kết quả gần mức trung bình ở nhiều mức chào.
export const HAT = { em: 1303, chieu: 1115 };

export const motVong = (d) => 2 * d - PHI;

// tran: số hợp đồng tối đa được ôm về một phía.
export function chayPhien(loai, d, tran, seed, day = false) {
  const c = PHIEN[loai], r = rng(seed), p = c.A * Math.exp(-c.k * d);
  let gia = 0, om = 0, ho = 0, treo = 0, mua = 0, ban = 0, omMax = 0;
  const dau = day ? { gia: [0], om: [0], ho: [0], treo: [0] } : null;
  for (let t = 0; t < PHUT; t++) {
    // Thứ tự gieo số cố định, nên cùng seed thì khách và giá giống hệt nhau ở mọi mức chào.
    const khachBan = r(), khachMua = r(), buoc = c.troi + c.sigma * normal(r);
    if (khachBan < p * c.ban && om < tran) { om++; mua++; ho += d - PHI / 2; }
    if (khachMua < p * c.mua && om > -tran) { om--; ban++; ho += d - PHI / 2; }
    treo += om * buoc; gia += buoc;
    omMax = Math.max(omMax, Math.abs(om));
    if (day) { dau.gia.push(gia); dau.om.push(om); dau.ho.push(ho); dau.treo.push(treo); }
  }
  ho -= Math.abs(om) * PHI / 2; // hết phiên đóng nốt số đang ôm, trả nửa vòng phí cho mỗi hợp đồng
  if (day) dau.ho[PHUT] = ho;
  return { mua, ban, khop: mua + ban, om, omMax, gia, ho, treo, tong: ho + treo, dau };
}

const nho = new Map();
export function trungBinh(loai, d, tran) {
  const k = `${loai}/${d.toFixed(1)}/${tran}`;
  if (!nho.has(k)) {
    const a = Array.from({ length: SO_PHIEN }, (_, i) => chayPhien(loai, d, tran, 1000 + i));
    nho.set(k, { khop: mean(a.map((x) => x.khop)), tong: mean(a.map((x) => x.tong)), ho: mean(a.map((x) => x.ho)), treo: mean(a.map((x) => x.treo)), om: mean(a.map((x) => Math.abs(x.om))), lo: a.filter((x) => x.tong < 0).length });
  }
  return nho.get(k);
}
export const MUC = Array.from({ length: 20 }, (_, i) => (i + 1) / 10);
export const TRAN = [KHONG_CHAN, 10, 3];

// Phiếu đoán: id lưu xuống máy, d là khoảng cách tới giá giữa.
export const PHIEU = { sat: 0.1, vua: 0.3, xa: 0.6, ratxa: 2 };
export const DICH = 7; // điểm trung bình mỗi phiên êm phải đạt mới được sang phần 2
