import { pct, signedPct } from '../../core/format.js';
import { KHOE, KY, LO, N, NHAT, TOP } from './canh.js';
import { NHIEU_VAN } from './mo-phong.js';

const p = (x) => signedPct(x);
export const CHU = [
  `Mỗi đường là một bộ tham số, bên trong chỉ là tung đồng xu. Bộ đầu tiên lãi ${pct(KY[0].trong)} một năm. Thử tới ${N} bộ ở lượt 1 thì bộ cao nhất đã là ${p(NHAT.trong)}. Tính trung bình nhiều lượt, con số này là ${pct(NHIEU_VAN.trong300)}.`,
  `Sang out-of-sample, đồng xu được tung lại từ đầu. Bộ lãi nhất không dốc lên nữa mà còn ${p(NHAT.kin)}, và ${LO} trong ${TOP.length} bộ đứng đầu bị lỗ.`,
  `Trợ lý xem cả ${TOP.length} bộ rồi chọn bộ lãi out-of-sample cao nhất, ${p(KHOE.kin)}. Một năm sau nó chỉ còn ${p(KHOE.sau)}. Đường nào cũng chỉ dốc lên ở đúng những đoạn đã dùng để chọn nó.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: chọn bộ lãi nhất trong 300 bộ ngẫu nhiên', thu: (n) => `Đã thử ${n} bộ`, nhat: 'Bộ lãi nhất', khoe: 'Bộ trợ lý chọn', nam: 'lãi quy ra năm', doan: ['in-sample', 'out-of-sample', 'một năm sau'], lo: [(a, b) => `${a}/${b} bộ`, 'bị lỗ'],
};
