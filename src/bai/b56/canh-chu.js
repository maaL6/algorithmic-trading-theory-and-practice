import { num, signed } from '../../core/format.js';
import { BAN, DUT, KQ, LECH, TB, TU_CHOI1 } from './canh.js';
import { N, NHIP } from './mo-phong.js';

export const CHU = [
  `Dòng B luôn chia cho ${N}, kể cả khi mới có một giá. Vì vậy ở nhịp 1 “trung bình” chỉ là ${num(TB[0][1])}, giá nào cũng cao hơn, nên bot mua ngay. Từ nhịp ${BAN} nó cộng thừa một giá, trung bình cao hơn hẳn giá nên bot bán ra.`,
  `Từ đó trung bình luôn nằm trên giá nên bot ngồi im. Tới nhịp ${DUT} thì mạng đứt, dòng A không đặt timeout nên bot đứng chờ mãi. Giá vẫn chạy tới nhịp ${NHIP}, còn bot không báo lỗi gì.`,
  `Chỉ sửa dòng B thì lỗi thứ ba lộ ra. Lệnh mua ở nhịp ${TU_CHOI1} bị từ chối mà bot vẫn nhớ là đã mua, nên ở nhịp ${LECH} nó bán thứ mình không có. Tài khoản thành short, hết phiên là ${signed(KQ.lai, 1)} điểm.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: ba lỗi mà Python không báo', gia: 'Giá hợp đồng VN30, điểm', tb: 'trung bình bot tính', mua: 'bot mua', ban: 'bot bán', treo: 'mạng đứt, bot treo', nhip: 'nhịp',
  lan: { nho: 'Bot tưởng', that: 'Tài khoản thật' }, giu: (v) => (v === 0 ? 'không giữ gì' : v > 0 ? `long ${v}` : `short ${-v}`), tuChoi: 'lệnh mua bị từ chối',
};
