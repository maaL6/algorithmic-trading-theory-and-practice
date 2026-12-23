// Mô hình ngoài sách: giá hợp đồng nhích ±1 điểm mỗi nhịp, hai chiều ngang nhau. Mỗi lệnh sống tối đa 240 nhịp.
// Điểm mở "có lợi thế" thì trong 12 nhịp đầu giá đi đúng hướng 60% số lần, sau đó lại ngang nhau.
import { rng } from '../../core/rng.js';

export const CHOT_LOI = 2, NHIP = 240, VON = 100, COC = 26, SO_LENH = 300; // triệu đồng; cọc một hợp đồng = 20% × 1.300 điểm × 100.000
const LOI_THE = { nhip: 12, p: 0.6 };
// Thuế phí 0,25 điểm và trượt giá 0,7 điểm mỗi vòng (sách tr. 112). Lệnh chờ: bớt trượt giá, đổi lại lỡ một phần tư tín hiệu.
export const DAT = { ngay: { phi: 0.25 + 0.7, lo: 0 }, cho: { phi: 0.25 + 0.7 * 0.55, lo: 0.25 } };
export const CAT = [4, 10, 0]; // 0 là không cắt lỗ
export const BAN_DAU = { cat: 0, hd: 3, dat: 'ngay', mo: false };
export const SEED = 164; // chọn cho giống lời khoe "19 trong 20 lệnh", và 300 lệnh sau thì gần mức giữa của 200 người

export function chayMot(seed, { cat, hd, dat, mo }, n = SO_LENH) {
  const { phi, lo } = DAT[dat], sl = cat || Infinity;
  let von = VON, thang = 0, vao = 0, te = 0, diem = 0, het = null;
  const duong = [VON];
  for (let i = 0; i < n; i++) {
    const r = rng(seed * 1000 + i); // cùng seed, cùng số thứ tự thì cùng một đường giá, đổi ô nào cũng so được
    const bo = r() < lo;
    if (het === null && !bo) {
      let x = 0;
      for (let b = 0; b < NHIP && x < CHOT_LOI && x > -sl; b++) x += r() < (mo && b < LOI_THE.nhip ? LOI_THE.p : 0.5) ? 1 : -1;
      const kq = x - phi;
      vao++; if (kq > 0) thang++;
      te = Math.min(te, kq); diem += kq; von += kq * hd * 0.1;
      if (von < hd * COC) het = i + 1; // không còn đủ tiền cọc cho số hợp đồng này
    }
    duong.push(von);
  }
  return { von, thang, vao, te, diem, het, duong };
}
const nho = {};
export function dam(cfg, so = 200) {
  const k = `${cfg.cat}-${cfg.hd}-${cfg.dat}-${cfg.mo}`;
  return (nho[k] ??= (() => {
    const L = Array.from({ length: so }, (_, i) => chayMot(i + 1, cfg));
    const v = L.map((x) => x.von).sort((a, b) => a - b);
    return { lai: L.filter((x) => x.von > VON).length, het: L.filter((x) => x.het !== null).length, giua: (v[so / 2 - 1] + v[so / 2]) / 2 };
  })());
}
