import { num } from '../../core/format.js';
import { DAO, LAI, SO, SUT, TE, TY } from './canh.js';

const n = (x) => num(x, 1);
export const CHU = [
  `Chỉ nhìn tổng lãi thì hai lần chạy như nhau. Sau ${SO} ngày với 100 triệu vốn, in-sample lãi ${n(LAI[0])} triệu, out-of-sample lãi ${n(LAI[1])} triệu.`,
  `Mở đường đi ra thì khác hẳn. In-sample leo khá đều, max drawdown chỉ ${n(SUT[0])} triệu. Out-of-sample có lúc rơi mất ${n(SUT[1])} triệu rồi mới leo lại, gấp ${n(TY)} lần.`,
  `Tách ra từng ngày, vẽ cùng một thước đo. Ngày tệ nhất in-sample lỗ ${n(-TE[0].v)} triệu, còn out-of-sample lỗ ${n(-TE[1].v)} triệu ở ngày ${TE[1].ngay}. Lãi mỗi ngày dao động gấp ${n(DAO[1] / DAO[0])} lần, nên phải tìm ra lý do đã.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: cùng mức lãi, khác đường đi', truc: 'Lãi cộng dồn, triệu đồng', ngay: (d) => `ngày ${d}`, chuaXem: 'chưa xem đường đi', hai: (a, b) => `${a} và ${b}`, trong: 'in-sample', ngoai: 'out-of-sample', tungNgay: 'Lãi lỗ từng ngày', trieu: (x) => `${x} triệu`,
};
