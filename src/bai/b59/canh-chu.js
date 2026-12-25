import { num } from '../../core/format.js';
import { DAY, HD_TY, NGUONG, TONG_TY } from './canh.js';
import { BAN_TIN, KHOP, THOA_THUAN } from './mo-phong.js';

export const CHU = [
  `Đường mua bán ròng của khối ngoại trong một phiên. Khung hình tự co cho vừa đường vẽ, nên bán ròng ${num(-DAY, 1)} tỷ trông như một cú rơi rất dốc.`,
  `Kéo khung ra tới ngưỡng nhỏ nhất trong bảng của sách, ${NGUONG} tỷ. Vẫn đường đó, giờ gần như nằm ngang: khối ngoại chưa làm gì đáng kể.`,
  `Một phiên khác, bản tin ghi mua ròng ${num(BAN_TIN)} tỷ. Bỏ ${num(THOA_THUAN)} tỷ thỏa thuận thì còn ${num(KHOP)}, cộng cả hợp đồng tương lai (${num(HD_TY)}) thì thành bán ròng ${num(-TONG_TY)} tỷ.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: đọc mua bán ròng của khối ngoại', duong: 'Mua bán ròng, tỷ đồng', khung: (x) => `khung ±${x} tỷ`, nguong: (x) => `ngưỡng ${x} tỷ`, ty: (x) => `${x} tỷ`, truc: 'Mua bán ròng một phiên, tỷ đồng',
  cot: { tin: ['Bản tin', ''], thoathuan: ['Bỏ', 'thỏa thuận'], hopdong: ['Hợp đồng', 'tương lai'], tong: ['Còn lại', ''] },
};
