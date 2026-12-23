import { NGAY, NGAY_NGAN, TT_CHU } from './chu.js';

export { NGAY, NGAY_NGAN };
// Mọi phần trăm tính trên tiền bỏ ra: tiền mua cổ phiếu, hoặc tiền cọc của hợp đồng. Mỗi thuật toán có 100 triệu nên 1% là 1 triệu.
export const PHI = { cs: 0.35, ps: 0.12 }; // % mỗi vòng, bảng tr. 32
// Phí hiện nay, lấy từ hai mục tong-phi-co-phieu-mot-vong và tong-phi-phai-sinh-mot-vong; bai.test.js báo khi hai mục ấy đổi số.
export const PHI_NAY = { cs: 0.4, ps: 0.15 };
export const PHIEN_NAM = 250, HAN_CS = PHIEN_NAM / 2; // mua phiên T, bán chiều phiên T+2 rồi mua lại ngay
export const TT = [
  { id: 'a', ...TT_CHU.a, vong: 500, lai: 0.08 },
  { id: 'b', ...TT_CHU.b, vong: 100, lai: 0.25 },
  { id: 'c', ...TT_CHU.c, vong: 4, lai: 4 },
];
const tron = (x) => Math.round(x * 1e6) / 1e6; // bỏ đuôi dấu phẩy động, để 33,75 không bị in thành 33,7
export function motNam(id, cho, { vong, lai, phi = PHI[cho] } = {}) {
  const t = TT.find((x) => x.id === id), v0 = vong ?? t.vong, l = lai ?? t.lai;
  if (cho === 'bo') return { vong: 0, gop: 0, phi: 0, con: 0, vi: 'khong-nhan' };
  if (cho === 'ps' && id === 'c') return { vong: 0, gop: 0, phi: 0, con: 0, vi: 'khong-chon-duoc' };
  const v = cho === 'cs' ? Math.min(v0, HAN_CS) : v0;
  return { vong: v, gop: tron(v * l), phi: tron(v * phi), con: tron(v * (l - phi)), vi: v < v0 ? 'cho-hang' : null };
}
export const tong = (x) => tron(TT.reduce((s, t) => s + motNam(t.id, x[t.id]).con, 0));
export const PHIEU = { 'ca-ba': { a: 'ps', b: 'ps', c: 'ps' }, ab: { a: 'ps', b: 'ps', c: 'cs' }, b: { a: 'bo', b: 'ps', c: 'cs' }, 'a-cs': { a: 'cs', b: 'ps', c: 'cs' } };
export const NHAT = Math.max(...['cs', 'ps', 'bo'].flatMap((a) => ['cs', 'ps', 'bo'].flatMap((b) => ['cs', 'ps', 'bo'].map((c) => tong({ a, b, c })))));

// Một tuần có 10 buổi: 0 là sáng thứ Hai, 9 là chiều thứ Sáu. Mua ngày d thì bán được từ chiều ngày d + 2.
export const banDuocTu = (d) => (d + 2) * 2 + 1;
// Các buổi đã bán, theo thứ tự. Bán xong mua lại ngay trong buổi đó.
export function tuan(ban) {
  let d = 0;
  for (const i of ban) d = Math.floor(i / 2);
  return { vong: ban.length, muaNgay: d, tu: banDuocTu(d), het: banDuocTu(d) > 9 };
}
export const hopLe = (ban) => ban.every((i, k) => i >= tuan(ban.slice(0, k)).tu && i <= 9);
export const DICH = 10; // cứu A: còn ít nhất 10 triệu mỗi năm
