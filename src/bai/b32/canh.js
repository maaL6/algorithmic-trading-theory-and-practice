// Cảnh bài 32: một báo cáo đẹp, rồi soi một round trip để thấy lỗi nặng nhất nhìn trước cuối phút ra sao, rồi bóc từng lỗi khỏi equity curve.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { BAO_CAO_2, duLieu, motVongTB, namTheo, PHIEN, suaLoi, taiKhoan } from './mo-phong.js';

export const GIAY = [4, 6, 6];
export const THU_TU = ['nhin', 'khop', 'thanh', 'toc']; // bóc theo thứ tự này, lỗi nặng nhất trước
export const TANG = THU_TU.reduce((a, id) => [...a, suaLoi(a[a.length - 1], id)], [BAO_CAO_2]).map((c) => ({ nam: namTheo(motVongTB(c).con), duong: taiKhoan(c) }));
const tb = (a) => a.reduce((s, x) => s + x, 0) / a.length, D = duLieu().nhat;
export const AN_GIAN = tb(D.day), MOI_DAU = AN_GIAN / 2, LAI_THAT = tb(D.lai); // điểm mỗi round trip. Hai đầu vào và ra như nhau vì đối xứng.
export const DAY_LUC = 0.5; // đáy và đỉnh nằm giữa phút
// Đường giá trong một phút, chỉ để vẽ: tung độ là phần của khoảng cách từ giá cuối phút tới đáy.
const PHUT = [[0, -0.2], [0.14, -0.55], [0.28, -0.35], [DAY_LUC, -1], [0.66, -0.55], [0.8, -0.72], [1, 0]];
export const VAO = PHUT.map(([a, b]) => [a, b * MOI_DAU]), RA = PHUT.map(([a, b]) => [a + 2, LAI_THAT - b * MOI_DAU]);

export function khung(t) {
  const [i, s] = buocCua(GIAY, t), k = (a, b) => (i === 1 ? em(doan(s, a, b)) : 0), bo = THU_TU.map((_, j) => (i === 2 ? em(doan(s, 0.4 + j * 1.25, 1.3 + j * 1.25)) : 0));
  const j = Math.max(0, bo.findIndex((p) => p < 1)), xong = bo[3] === 1;
  return {
    i, den: i === 0 ? giua(0, PHIEN, doan(s, 0.4, 3)) : PHIEN,
    vao: i === 1 ? doan(s, 0.3, 1.4) : 0, luiVao: k(1.6, 2.3), ra: i === 1 ? doan(s, 2.4, 3.4) : 0, luiRa: k(3.6, 4.3), so: k(4.4, 5),
    bo, nam: xong ? TANG[4].nam : giua(TANG[j].nam, TANG[j + 1].nam, bo[j]), duong: xong ? TANG[4].duong : TANG[j].duong.map((v, n) => giua(v, TANG[j + 1].duong[n], bo[j])),
  };
}
