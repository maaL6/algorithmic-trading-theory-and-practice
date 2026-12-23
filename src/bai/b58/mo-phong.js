import { normal, rng } from '../../core/rng.js';

// Một năm giả của khối ngoại và giá hợp đồng VN30. Mọi tham số là minh họa, không đo từ thị trường thật.
// Dòng tiền F bền: mỗi ngày giữ lại 60% của ngày trước. Giá trong ngày đi cùng phần tiền mới tới của chính ngày đó.
// con là tương quan giữa dòng tiền hôm nay và mức giá đổi của NGÀY MAI: thứ duy nhất người đi theo còn kiếm được.
export const PHIEN = 250, DAO = 0.012, BEN = 0.6, CUNG = 0.45;
export const HOP_DONG = 8, DIEM_VN30 = 1250, VON = HOP_DONG * DIEM_VN30 * 100_000; // 1 tỷ đồng
export const PHI_DIEM = 0.95; // mỗi vòng: 0,25 điểm thuế phí web tạm tính + 0,7 điểm trượt giá ở tr. 112, như bàn của người học ở bài 12
export const PHI = PHI_DIEM / DIEM_VN30; // phần của giá trị hợp đồng
export const PHI_VONG = PHI_DIEM * 100_000 * HOP_DONG; // đồng mỗi phiên cho 8 hợp đồng
export const LUAT = ['ngay', 'mai', 'ba'];
export const CON = [0, 0.05, 0.15];

export function namGia(seed, con) {
  const r = rng(seed), F = [normal(r)], gia = [0];
  for (let t = 1; t < PHIEN + 3; t++) {
    const z = normal(r), e = normal(r);
    F.push(BEN * F[t - 1] + 0.8 * z);
    gia.push(DAO * (CUNG * z + con * F[t - 1] + Math.sqrt(1 - CUNG ** 2 - con ** 2) * e));
  }
  return { F, gia };
}
export function viThe(F, t, luat) {
  const d = (i) => Math.sign(F[i]);
  if (luat === 'ngay') return d(t);
  if (luat === 'mai') return d(t - 1);
  return d(t - 1) === d(t - 2) && d(t - 2) === d(t - 3) ? d(t - 1) : 0;
}
// Tiền lãi cộng dồn (triệu đồng), số phiên có vào lệnh, tiền phí (triệu đồng).
export function chay(seed, con, luat) {
  const { F, gia } = namGia(seed, con), duong = [0];
  let lai = 0, vao = 0;
  for (let t = 3; t < PHIEN + 3; t++) {
    const p = viThe(F, t, luat);
    if (p) { vao++; lai += (p * gia[t] - PHI) * VON; }
    duong.push(lai / 1e6);
  }
  return { duong, vao, phi: (vao * PHI_VONG) / 1e6, lai: lai / 1e6 };
}
export const HAT = 2511; // chọn cho cả ba luật gần mức trung bình
// Trên 1.000 năm giả: lãi trung bình một năm (triệu đồng) và phần số năm có lãi. Test tính lại.
export const TB = {
  0: { ngay: [664, 1], mai: [-194, 0.15], ba: [-102, 0.22] },
  0.05: { ngay: [736, 1], mai: [-75, 0.35], ba: [-30, 0.42] },
  0.15: { ngay: [879, 1], mai: [165, 0.82], ba: [115, 0.8] },
};

// Ước tính của sách, tr. 228–229
export const GIU = 14512, DIEM_SACH = 950, DIEM_THAT = 1275;
export const uocTinh = (h, diem) => (h * GIU * diem * 100_000) / 1e9; // tỷ đồng
