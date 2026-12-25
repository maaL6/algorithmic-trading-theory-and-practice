// Cảnh bài 60: vì sao nạp đủ một hợp đồng cộng một khoản đệm. Thiếu đệm thì lệnh sau bị từ chối, dư tiền thì khi lỗi hệ thống mở được nhiều hợp đồng hơn.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { chayTuan, DEM_XAU, KY_QUY, matKhiLoi, NGAY, soHopDong, THANG, THUA, VONG_NGAY } from './mo-phong.js';

export const GIAY = [4.5, 5, 6];
export const SAT = Math.ceil(KY_QUY / 1000), DEM = Math.ceil((KY_QUY + DEM_XAU) / 1000), NHIEU = 120; // triệu đồng
export const CAN = KY_QUY / 1000, SO_LENH = NGAY.length * VONG_NGAY;
// Số dư sau từng lệnh, triệu đồng.
export const DUONG_SAT = chayTuan(SAT)[0].vong.reduce((a, th) => [...a, [a.length, a.at(-1)[1] + (th ? THANG : THUA) / 1000]], [[0, SAT]]);
export const DUONG_DEM = Array.from({ length: SO_LENH }, (_, k) => [k, DEM + (k * THUA) / 1000]);
export const BINH = [DEM, NHIEU].map((tien) => ({ tien, so: soHopDong(tien * 1000), mat: matKhiLoi(tien * 1000) / 1000 }));
export const GUI = Math.max(...BINH.map((b) => b.so)) + 1; // số lệnh gửi lại, đủ để tài khoản nào cũng có lệnh bị từ chối

export function khung(t) {
  const [i, s] = buocCua(GIAY, t), z = i === 0 ? 0 : i === 1 ? em(doan(s, 0.4, 1.5)) : 1;
  const cuoi = DUONG_SAT.length - 1;
  return {
    i, z, sat: i ? cuoi : giua(0, cuoi, doan(s, 0.6, 2.9)), tuChoi: i ? 1 : doan(s, 3, 3.4),
    dem: i === 0 ? -1 : i === 1 ? giua(0, SO_LENH - 1, doan(s, 1.7, 4)) : SO_LENH - 1,
    lenh: Array.from({ length: GUI }, (_, j) => (i < 2 ? 0 : doan(s, 0.5 + j * 0.7, 1.1 + j * 0.7))), mat: i < 2 ? 0 : em(doan(s, 4.3, 5)),
  };
}
