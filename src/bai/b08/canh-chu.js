import { num, pct } from '../../core/format.js';
import { DEU, GAP, PHIEN } from './canh.js';
import { VANG_TU } from './mo-phong.js';

const ty = (x) => num(x / 1e9, 1);
export const CHU = [
  `Cột xám là những gì người khác khớp mỗi phiên, phần trắng là của bạn. Mua gấp thì phần của bạn to bằng tất cả họ cộng lại, giá bật lên và bạn trả thêm ${ty(GAP.them)} tỷ đồng.`,
  `Vẫn ngần ấy cổ phiếu, chia đều ${PHIEN} phiên thì mỗi lát chỉ bằng ${pct(DEU.ty[0][1] / 100)} của họ. Giá khớp chỉ nhích lên một chút.`,
  `Từ phiên ${VANG_TU}, cột xám còn một nửa. Lát của bạn không đổi mà tỷ lệ thành ${pct(DEU.dinh)}, nên giá khớp nhích thêm. Tính ra vẫn chỉ trả thêm ${ty(DEU.them)} tỷ.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: mua gấp và chia nhỏ lệnh', muaGap: 'Mua gấp', chiaDeu: 'Chia đều (TWAP)', gia: (x) => `giá lúc nhận lệnh ${x}`, gap: (x) => `mua gấp: ${x} tỷ`,
  them: (x) => `Trả thêm ${x} tỷ`, con: (x) => `còn ${x} triệu`, du: 'đã mua đủ', phien: (p) => (p === 1 ? '' : `phiên ${p}`),
};
