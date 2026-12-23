// File config giả và một buổi sáng lộ key. Mọi giá trị trong file đều là giả. Chữ nằm ở chu.js.
// nhom: mat = ai cầm cũng dùng được, rieng = chỉ mình bạn giữ, chung = gửi được.
// Ba tham số cuối dùng đúng tên trong file config của sách (tr. 247, bản tiếng Anh p. 237).
import { DONG, VIEC_CHU } from './chu.js';

const TEN_DONG = [
  ['key', 'API_KEY', 'mat'], ['secret', 'API_SECRET', 'mat'], ['phien', 'ACCESS_TOKEN', 'mat'], ['tk', 'ACCOUNT', 'rieng'], ['may', 'SERVER_URL', 'chung'], ['ma', 'TICKER', 'chung'],
  ['lo', 'CUT_LOSS_THRESHOLD', 'chung'], ['loi', 'TAKE_PROFIT_THRESHOLD', 'chung'], ['vong', 'MAX_ROUND', 'chung'],
];
export const TEP = TEN_DONG.map(([id, ten, nhom]) => ({ id, ten, nhom, gia: DONG[id][0], y: DONG[id][1] }));
export const TRONG = '"changeme"'; // giá trị của dòng để trống, giống file mẫu trong sách
const het = TEP.map((d) => d.id), chung = TEP.filter((d) => d.nhom === 'chung').map((d) => d.id);
// Mỗi phiếu đoán ứng với những dòng còn nguyên giá trị khi tới tay cộng tác viên.
export const PHIEU = { ca: het, 'bo-secret': het.filter((x) => x !== 'secret'), 'tu-xoa': het, mau: chung };

export function lamDuoc(gui) {
  const co = (x) => gui.includes(x), vao = co('key') && co('secret');
  return { gia: vao || co('phien'), xem: vao || co('phien'), dat: co('phien'), lua: co('tk'), chay: chung.every(co) };
}
export const sachSe = (gui) => TEP.every((d) => gui.includes(d.id) === (d.nhom === 'chung'));

// ------------------------------------------------------------ Xử lý khi lộ
export const LUC_DAU = 10 * 60 + 4, MOI_PHUT = 600; // phút trong ngày; nghìn đồng mất mỗi phút
const VIEC_SO = { xoaTep: [2, false], matKhau: [3, false], tatMay: [1, false], xoaKhoa: [2, true], goi: [6, true], soLenh: [1, false] }; // [số phút, có chặn được lệnh lạ không]
export const VIEC = Object.fromEntries(Object.entries(VIEC_SO).map(([k, [phut, dung]]) => [k, { ...VIEC_CHU[k], phut, dung }]));
export function dienBien(ds) {
  let phut = 0, mat = 0, chan = false, sach = false;
  const dong = ds.map((k, i) => {
    const v = VIEC[k], dau = phut;
    phut += v.phut;
    if (!chan) mat += v.phut * MOI_PHUT;
    const y = chan && v.sau ? v.sau : v.y;
    if (k === 'soLenh') sach = chan;
    if (v.dung) chan = true;
    return { id: i, k, gio: LUC_DAU + dau, xong: LUC_DAU + phut, y, mat };
  });
  return { dong, phut, mat, chan, xong: chan && sach };
}
export const TOT_NHAT = VIEC.xoaKhoa.phut * MOI_PHUT;
export const gio = (p) => `${Math.floor(p / 60)}:${String(p % 60).padStart(2, '0')}`;
