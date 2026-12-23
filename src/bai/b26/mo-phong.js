// Chín gói dữ liệu theo tr. 88–91 (bản tiếng Anh: pp. 84–86). Số điểm, giờ làm sạch và mọi mã, giá trong lần chạy thử là giả định của bài.
import { CHAY, CHU_GOI, CHU_TT, KHONG } from './chu.js';

const DIEM = { TT: 30, BC: 35, CT: 10, VM: 10, HH: 10, CS: 5, NN: 5, TH: 5, NB: 5 };
export const GOI = Object.keys(DIEM).map((id) => ({ id, ten: CHU_GOI[id][0], diem: DIEM[id], mau: CHU_GOI[id][1] }));
export const MA_GOI = GOI.map((g) => g.id);
export const goi = Object.fromEntries(GOI.map((g) => [g.id, g]));
export const NGAN_SACH = 75;
export const GIO_DON = 1.5; // giờ làm sạch mỗi tuần cho một gói

const tt = (ma, can, nen) => ({ ten: CHU_TT[ma][0], can, nen, luat: CHU_TT[ma][1] });
export const THUAT_TOAN = {
  da: tt('da', ['TT'], []),
  re: tt('re', ['TT', 'BC', 'CT'], []),
  manh: tt('manh', ['TT', 'CS'], ['CT']),
};
export const MA_TT = Object.keys(THUAT_TOAN);

// Ca của thuật toán 're': mã Q chia cổ phiếu thưởng 1:1.
export const Q = { giaCu: 50000, giaMoi: 25000, laiCu: 5000, laiMoi: 2500 };
export const pe = (gia, lai) => gia / lai;
export const tong = (gio) => gio.reduce((s, g) => s + goi[g].diem, 0);
export const thua = (ma, gio) => gio.filter((g) => !THUAT_TOAN[ma].can.includes(g) && !THUAT_TOAN[ma].nen.includes(g));

// Chạy thử một ngày. trang: 'dung' thuật toán dừng vì thiếu dữ liệu, 'nham' chạy nhưng mua nhầm, 'chay' chạy đúng luật.
export function chayThu(ma, gio) {
  const co = (g) => gio.includes(g), c = CHAY[ma], dong = [];
  const hoi = ([h, d], dam) => dong.push({ h, d, dam });
  const dung = ([h], vi) => { hoi([h, KHONG], true); return { trang: 'dung', dong, vi }; };
  const xong = () => ({ trang: 'chay', dong, vi: c.xong });
  if (ma === 'da') {
    if (!co('TT')) return dung(c.gia, c.thieuGia);
    for (const x of [c.gia, c.tb, c.hon, c.ra]) hoi(x);
    return xong();
  }
  if (ma === 'manh') {
    if (!co('TT')) return dung(c.r, c.thieuGia);
    hoi(c.r);
    if (!co('CS')) return dung(c.chiSo, c.thieuChiSo);
    for (const x of [c.chiSo, c.boR, c.muaS]) hoi(x);
    return xong();
  }
  if (!co('TT')) return dung(c.gia, c.thieuGia);
  hoi(c.gia);
  if (!co('BC')) return dung(c.lai, c.thieuLai);
  if (!co('CT')) {
    hoi(c.lai);
    hoi(c.peSai);
    hoi(c.muaQ, true);
    return { trang: 'nham', dong, vi: c.nham };
  }
  for (const x of [c.thuong, c.laiMoi, c.peDung, c.muaKhac]) hoi(x);
  return xong();
}
