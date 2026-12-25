// Cảnh bài 35: máy lấy luật điểm cao nhất trong 14 luật vô nghĩa, nên training set lúc nào cũng đẹp lên. Sang năm sau, phần đẹp đó biến mất.
// Bước 1, 2 dùng đúng thị trường của lượt 1 trong phần thử. Bước 3 là trung bình 1.000 lượt.
import { buocCua, doan, em, giua, ra } from '../../core/nhip.js';
import { deNghi, dinh, dung, GIEO, seedCua, sinh, SO_LUAT, TOI_DA } from './mo-phong.js';

export const GIAY = [5, 4.5, 5.5];
const D = sinh(seedCua(0)), THAT = [0, 1]; // hai luật thật
export const NEN = dung(D, THAT).buoc[1]; // điểm của bản chỉ có hai luật thật
export const THEM = Array.from({ length: SO_LUAT - 2 }, (_, i) => dung(D, [...THAT, i + 2]).buoc[2]).sort((a, b) => b.hl - a.hl); // thêm từng luật vô nghĩa vào bản đó
export const CHON = deNghi(D, THAT).j, TEN_CHON = D.ten[CHON];
const MOC = Array.from({ length: TOI_DA }, (_, i) => i + 1);
export const TB = { hl: MOC.map((n) => [n, GIEO.hl[n - 1]]), ns: MOC.map((n) => [n, GIEO.ns[n - 1]]) };
export const DINH = dinh(GIEO.ns.map((ns) => ({ ns })), 'ns'); // vị trí của số luật cho năm sau tốt nhất

export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  const sang = i === 0 ? 0 : em(doan(i > 1 ? 9 : s, 0.6, 2.8));
  return { i, sang, nen: giua(NEN.hl, NEN.ns, sang), diem: THEM.map((b, n) => giua(giua(NEN.hl, b.hl, i ? 1 : ra(doan(s, 0.5 + n * 0.16, 1.2 + n * 0.16))), b.ns, sang)), chon: i ? 1 : em(doan(s, 3.5, 4)), den: i === 2 ? giua(1, TOI_DA, doan(s, 0.5, 4)) : 1, kq: i === 2 ? em(doan(s, 4.1, 4.5)) : i === 1 ? em(doan(s, 2.9, 3.3)) : 0 };
}
