// Bốn hồ sơ xin vốn. Cặp 20/34 và 20/3 là của sách (tr. 166–167, pp. 158–159), các số còn lại là giả định của bài học.
import { binomTail } from '../../core/stats.js';
import { LAM, XEP } from './chu.js';

export const RF = 0.03, INDEX = 0.34; // lãi suất phi rủi ro và mức tăng VN-Index năm 2021 theo sách
export const HO_SO = {
  A: { lai: 0.20, sd: 0.24, lenh: 320, thang: 176, thuoc: 'index', lam: LAM.A },
  B: { lai: 0.20, sd: 0.08, lenh: 400, thang: 224, thuoc: 'rf', lam: LAM.B },
  C: { lai: 0.60, sd: 0.55, lenh: 6, thang: 4, thuoc: 'index', lam: LAM.C },
  D: { lai: 0.37, sd: 0.16, lenh: 400, thang: 224, thuoc: 'rf', lam: LAM.D },
};
export const TEN = Object.keys(HO_SO);
export const MUC = { index: INDEX, rf: RF };
export const hon = (k, thuoc = HO_SO[k].thuoc) => HO_SO[k].lai - MUC[thuoc];
// Gọt sai số dấu phẩy động: không có bước này thì 0,17 ÷ 0,08 hiện 2,13 còn 0,34 ÷ 0,16 lại hiện 2,12.
const got = (x) => Math.round(x * 1e9) / 1e9;
export const tyLe = (lai, sd, rf = RF) => got((lai - rf) / sd);
export const sharpeCua = (k, rf = RF) => tyLe(HO_SO[k].lai, HO_SO[k].sd, rf);
// Vay (hoặc dùng đòn bẩy) L lần, coi như vay được ở đúng lãi suất phi rủi ro.
export const donBay = (k, L, rf = RF) => ({ lai: L * HO_SO[k].lai - (L - 1) * rf, sd: L * HO_SO[k].sd });
export const canL = (k, dich, rf = RF) => (dich - rf) / (HO_SO[k].lai - rf);
// Trong 1.000 người vào lệnh bằng đồng xu, bao nhiêu người thắng được ít nhất chừng ấy lệnh.
export const tungXu = (k) => 1000 * binomTail(HO_SO[k].lenh, HO_SO[k].thang, 0.5);
// Ngưỡng của sách: tr. 167, p. 159. Bản tiếng Việt in “3” ở cột cuối, bản tiếng Anh in đúng là “≥ 3”.
export const nhom = (s) => (s < 1 ? 0 : s < 2 ? 1 : s < 3 ? 2 : 3);
export const xep = (s) => XEP[nhom(s)];
