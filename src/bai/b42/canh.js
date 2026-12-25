// Cảnh bài 42: mỗi cổ phiếu là một lát ngang, cao bằng số tiền trả thêm so với giá lúc quyết định. Diện tích chính là chi phí.
import { buocCua, doan, em, ra } from '../../core/nhip.js';
import { CACH, haoPhi, MUON, NGAY, PD, PHI } from './mo-phong.js';

export const GIAY = [5, 5, 5];
export const S = haoPhi('thieu', NGAY.len), THIEU = MUON - S.kl, MUA_DAU = S.arrive - PD;
export const LAT = S.fills.reduce((a, f) => [...a, { tu: a.length ? a[a.length - 1].tu + a[a.length - 1].kl : 0, kl: f.qty, them: f.price - PD }], []);
export const LO = NGAY.len.cuoi - PD;
export const BANG = CACH.map((c) => ({ c, len: haoPhi(c, NGAY.len).total, xuong: haoPhi(c, NGAY.xuong).total }));
export { PHI };
export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  return { i, lat: LAT.map((_, j) => (i ? 1 : em(doan(s, 0.6 + j * 0.7, 1.5 + j * 0.7)))), lo: i ? em(doan(i > 1 ? 9 : s, 0.5, 1.6)) : 0, phi: i ? em(doan(i > 1 ? 9 : s, 2.2, 3.2)) : 0, len: i === 2 ? ra(doan(s, 0.4, 1.6)) : 0, xuong: i === 2 ? ra(doan(s, 2.4, 3.6)) : 0 };
}
