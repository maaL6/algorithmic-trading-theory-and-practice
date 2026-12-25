import { num, signed } from '../../core/format.js';
import { BAO, CHAM, GIA_DAT, THAT, XUYEN } from './canh.js';
import { CHO } from './mo-phong.js';

const dong = (b) => Math.round(Math.abs(b) * CHO.vang.buoc);
export const CHU = [
  `Giá xuống đúng ${num(GIA_DAT)} đồng một lần rồi quay lên. Theo luật “chạm giá là khớp”, báo cáo ghi là đã mua và đang lãi ${num(CHAM.lai)} đồng mỗi cổ phiếu.`,
  `Mở order book ra thì trước bạn có ${num(CHAM.o.truoc)} lô đang chờ. Lúc giá chạm, chỉ ${num(CHAM.o.taiX)} lô được khớp rồi giá đi lên. Bạn vẫn đứng sau ${num(CHAM.o.truoc - CHAM.o.taiX)} lô, tức là chưa mua được gì.`,
  `Lệnh khác, giá xuống hẳn dưới ${num(GIA_DAT)} thì cả hàng đã khớp, có cả bạn, và lệnh này đang lỗ ${num(-XUYEN.lai)} đồng. Tính chung 1.000 lệnh, khớp ảo trung bình lãi ${num(dong(BAO.laiMa))} đồng, còn khớp thật lỗ ${num(dong(THAT.lai))} đồng.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: giá chạm limit order thì đã khớp chưa', gia: 'Giá sau mỗi lần cập nhật, đồng', hang: 'Hàng chờ ở giá bạn đặt, mỗi ô 10 lô', ban: 'bạn', dong: 'báo cáo không xét tới hàng chờ',
  baoCao: 'Báo cáo ghi', thucTe: 'Thực tế', mua: 'đã mua', daMua: (x) => `đã mua, ${x} đồng`, con: (n) => `còn ${n} lô trước bạn`,
};
