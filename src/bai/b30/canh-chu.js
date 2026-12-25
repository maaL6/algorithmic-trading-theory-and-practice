import { num, pct } from '../../core/format.js';
import { DUA2, KIP, KIP_NHAT, NHAT, NHAT_NHI } from './canh.js';
import { CAN, MA } from './mo-phong.js';

const a = MA[NHAT_NHI], b = MA[KIP_NHAT];
export const CHU = [
  `Cùng một tin, bốn nguồn chạy đua. Ba nguồn tới trước ${CAN} mili giây, còn ${a} lần này bị khựng, mất ${num(DUA2[NHAT_NHI] / 1000, 1)} giây mới tới.`,
  `Đếm cả ngày thì ${a} về nhất nhiều lần nhất, ${pct(NHAT[NHAT_NHI])} số tin. Chỉ nhìn bảng này thì ai cũng chọn ${a}.`,
  `Đổi câu hỏi thành bao nhiêu tin tới kịp trong ${CAN} mili giây. ${a} còn ${pct(KIP[NHAT_NHI])}, thua ${b} với ${pct(KIP[KIP_NHAT])}. Số lần về nhất không cho biết lúc thua thì chậm bao nhiêu.`,
];
export const NHAN = { ten: 'Cảnh minh hoạ: bốn nguồn dữ liệu chạy đua', motTin: 'Một tin', nhat: 'Tỷ lệ về nhất', kip: (h) => `Tỷ lệ tới kịp ${h} mili giây`, ms: (x) => `${x} mili giây`, han: (h) => `hạn ${h}` };
