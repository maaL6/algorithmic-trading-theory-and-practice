import { num, pct } from '../../core/format.js';
import { CAT, GIU, LAN1 } from './canh.js';
import { HONG, MUA, THAT } from './mo-phong.js';

const l = LAN1.lenh[0];
export const CHU = [
  `Giá như buộc vào giá trị bằng một chiếc lò xo: càng lệch xa thì càng bị kéo về. Khi giá trị vẫn là ${num(THAT)}, thuật toán mua ở ${num(l.mua)}, bán ở ${num(l.ban)} và lãi ${pct(LAN1.ret, 1)} sau phí.`,
  `Ở công ty khác, giá trị thật tụt xuống ${num(HONG)}. Lò xo giờ kéo giá về mức mới. Thuật toán không biết nên vẫn so với ${num(THAT)}, và giá càng rơi thì nó càng thấy rẻ.`,
  `Vì vậy có stop-loss cũng không đỡ. Cắt lỗ xong, nó thấy giá vẫn dưới ${num(MUA)} nên mua lại ngay. ${num(CAT.lenh.length)} lệnh đều lỗ, mất tổng cộng ${pct(-CAT.ret, 1)}, còn mua một lần rồi giữ thì mất ${pct(-GIU.ret, 1)}.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: giá bị kéo về giá trị', dau: ['Giá trị không đổi', 'Giá trị thật đã giảm', 'Cắt lỗ 10% rồi thấy rẻ lại mua'], truc: 'Giá mô phỏng, nghìn đồng',
  nghi: (x) => `vẫn so với ${x}`, that: (x) => `giá trị thật ${x}`, mua: (x) => `mua ${x}`, lai: (x) => `lãi ${x}`, lo: (x) => `mất ${x}`, soLo: (n) => `số lệnh lỗ: ${n}`,
};
