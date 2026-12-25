import { num, pct } from '../../core/format.js';
import { CAN, D, DUOC, GIA, LAN, M, MAT, O } from './canh.js';

export const CHU = [
  `Khi có tin, giá B đi từ ${num(D)} về phía giá chào mua ${num(O)}. Ở ${num(M)}, giá đã đi được ${num(MAT)} đồng, còn ${num(DUOC)} đồng cho người mua lúc này.`,
  `Đổ bể thì mất cả đoạn đỏ, ${num(MAT)} đồng. Thành công thì chỉ được đoạn xanh, ${num(DUOC)} đồng. Phải được ${LAN} lần mới bù một lần mất, nên trong ${LAN + 1} lần phải thành công ${LAN}, tức ${pct(CAN[0])}.`,
  `Đoạn đỏ chiếm bao nhiêu phần con đường thì bạn phải chắc bấy nhiêu. Mua ở ${num(GIA[1])} thì cần ${pct(CAN[1])}, mua ở ${num(GIA[2])} thì chỉ cần ${pct(CAN[2])}. Tin càng nhiều người biết, giá càng cao thì càng khó có lãi.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: mức hòa vốn khi mua theo tin sáp nhập', duong: 'Giá cổ phiếu B khi có tin', sauLan: 'Mấy lần được bù một lần mất?', can: 'Phải chắc bao nhiêu mới hòa vốn',
  doBe: (x) => `${x}, đổ bể`, thanh: (x) => `thành công, ${x}`, daDi: (p) => `Giá đã đi ${p}`, con: (x) => `quãng đường, chỉ còn ${x} đồng`, motLan: (x) => `mất ${x}`, hoaVon: (n, x) => `${n} lần được ${x} thì hòa`,
  mua: (x) => `mua ở ${x}`, matDo: 'đỏ: có thể mất', duocXanh: 'xanh: có thể được',
};
