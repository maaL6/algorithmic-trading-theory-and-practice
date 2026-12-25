import { num, pct } from '../../core/format.js';
import { CHIEM, DAY_GIA, motNgay, nhieu } from './canh.js';
import { LENH, SO_NGAY } from './mo-phong.js';

export const chu = () => {
  const n = nhieu();
  return [
    `Một ngày thường, giá không đổi. Dồn cả ${LENH} nghìn cổ phiếu vào khung giờ đầu thì lệnh của bạn chiếm ${pct(CHIEM.dau)} lượng khớp ở đó, và tự đẩy giá mua lên ${num(DAY_GIA.dau[0])} đồng.`,
    `Chia theo khối lượng: khung nào đông thì mua nhiều. Khung nào bạn cũng chỉ chiếm ${pct(CHIEM.kl)}, nên giá chỉ bị đẩy lên ${num(DAY_GIA.kl[0])} đồng, dù vẫn mua đủ ${LENH} nghìn.`,
    `Ngày đầu tiên giá nhích lên, nên dồn đầu phiên rẻ hơn VWAP ${pct(-motNgay.dau, 2)}. Tính trung bình ${num(SO_NGAY)} ngày thì nó lại đắt hơn ${pct(n.dau.tb, 2)}, còn chia theo khối lượng tốn ít nhất, ${pct(n.kl.tb, 2)}.`,
  ];
};
export const NHAN = {
  ten: 'Cảnh minh hoạ: dồn lệnh hay chia theo khối lượng', day: 'Giá bị đẩy lên, đồng', don: (x) => `dồn đầu phiên ${x}`, chuGiai: 'xám: người khác, trắng: bạn', motNgay: 'Ngày đầu tiên', nghinNgay: 'Trung bình 1.000 ngày', dat: 'đắt hơn VWAP',
  cach: { dau: 'Dồn đầu phiên', deu: 'Chia đều', kl: 'Theo khối lượng', cuoi: 'Dồn cuối phiên' },
};
