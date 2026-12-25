// Cảnh bài 33: cùng một mức giá đặt, giá chỉ chạm thì hàng chờ mới nhích vài lô, giá xuyên qua thì cả hàng đã khớp.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { cham, chiCham, CHO, giaThat, lenhCua, LUAT, NHIP } from './mo-phong.js';

export const GIAY = [4.5, 5, 6], X = -CHO.vang.duoi, GIA_DAT = giaThat('vang', X), LO_MOI_O = 10;
const DS = lenhCua('vang');
export const BAO = cham(DS, LUAT.cham), THAT = cham(DS, LUAT.that);
// Sau mỗi lần cập nhật còn bao nhiêu lô đứng trước bạn. Cổ phiếu vắng nên mỗi lần cập nhật là đúng một giao dịch.
export function hangCho(o) {
  let con = o.truoc;
  return [con, ...o.gia.map((p, i) => (con = con === 0 || p < X ? 0 : p === X ? Math.max(0, con - o.kl[i]) : con))];
}
const lenh = (o) => ({ o, duong: [[0, 0], ...o.gia.map((p, i) => [i + 1, p])], hang: hangCho(o), cham: o.gia.findIndex((p) => p <= X) + 1, lai: o.cuoi * CHO.vang.buoc });
// Lệnh đầu tiên chỉ chạm (cũng là lệnh 1 ở phần thử), và lệnh đầu tiên bị xuyên qua rồi đang lỗ. Không chọn lọc gì thêm.
export const CHAM = lenh(chiCham(DS)[0]), XUYEN = lenh(DS.find((o) => o.xuyen && o.cuoi < 0));

export function khung(t) {
  const [i, s] = buocCua(GIAY, t), L = i < 2 ? CHAM : XUYEN;
  const lan = i === 0 ? giua(0, NHIP, doan(s, 0.4, 3.4)) : i === 1 ? giua(0, NHIP, doan(s, 1.2, 4)) : giua(0, NHIP, doan(s, 0.8, 4.8)), a = Math.floor(lan), p = lan - a;
  return { i, lan, hien: i === 1 ? em(doan(s, 0.2, 0.9)) : i ? 1 : 0, hang: giua(L.hang[a], L.hang[Math.min(NHIP, a + 1)], p), bao: lan >= L.cham, xong: lan === NHIP };
}
