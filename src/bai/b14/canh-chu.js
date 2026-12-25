import { num, pct } from '../../core/format.js';
import { NGUONG_MUA, NHIN } from './canh.js';

const [a, b] = NHIN;
export const CHU = [
  'Một tin tốt không tới mọi người cùng lúc. Người biết sớm mua trước, người biết muộn mua sau, nên lực mua kéo dài và giá lên từng nấc. Khi ai cũng mua rồi thì không còn ai đẩy giá lên nữa.',
  `Thuật toán chỉ thấy giá. Nó so giá hôm nay với giá ${a.N} phiên trước: cao hơn quá ${pct(NGUONG_MUA)} thì mua, thấp hơn thì bán. Với FPT, nó mua ở ${num(a.mua)}, bán ở ${num(a.ban)} và lãi ${pct(a.ret, 1)} sau phí.`,
  `Đổi sang nhìn lại ${b.N} phiên thì nó mua trễ đúng ${b.t0 - a.t0} phiên, mà giá đã lên ${num(b.mua)}. Lúc bán nó cũng trễ hơn, chỉ còn được ${num(b.ban)}. Cùng một đà tăng, lần này lỗ ${pct(-b.ret, 1)}.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: đà tăng của giá và người vào trễ', tin: 'Tin lan tới từng người, giá lên từng nấc', som: 'biết sớm', muon: 'biết muộn', het: 'không còn ai mua thêm',
  nhin: (n) => `So với giá ${n} phiên trước`, truc: 'Giá FPT, nghìn đồng', mua: (x) => `mua ${x}`, ban: (x) => `bán ${x}`, lai: (x) => `lãi ${x}`, lo: (x) => `lỗ ${x}`,
};
