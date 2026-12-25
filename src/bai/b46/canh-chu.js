import { num, pct } from '../../core/format.js';
import { K, nam, RONG, VON } from './canh.js';
import { nhoNhat, SACH, TOI_DA } from './mo-phong.js';

export const chu = () => [
  `Hôm nay A long ${SACH.A} hợp đồng, B short ${-SACH.B}, C đứng ngoài. Gộp vào một tài khoản, ${SACH.A} hợp đồng long bù cho ${SACH.A} hợp đồng short, chỉ còn net position short ${-RONG.sach}. Nhờ bù nhau nên cần ít vốn hơn.`,
  `Hôm khác cả ba cùng long ${TOI_DA} thì không còn gì để bù. Net position lên ${RONG.cung}, vượt quá mức vốn ${VON} tính theo ngày hôm nay, và phần dư ra phải bỏ.`,
  `Cùng vốn ${K}, chấm trắng là tín hiệu phải bỏ. Ba thuật toán khác nhau hay bù cho nhau nên chỉ bỏ lỡ ${pct(nam('khac').lo, 1)}. Ba thuật toán gần giống nhau hay dồn về một phía, bỏ lỡ ${pct(nam('giong').lo, 1)}, nên phải có vốn ${num(nhoNhat('giong'))} mới đủ.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: long và short bù nhau trong một tài khoản', viThe: (c, v) => `${c} ${v > 0 ? `long ${v}` : v < 0 ? `short ${-v}` : 'đứng ngoài'}`, net: 'Tài khoản chung', hd: (x) => `short ${x}`, von: (x) => `vốn ${x}`, thieu: (n, x) => `long ${n}, vốn thiếu ${x}`,
  nhom: { khac: 'Khác nhau', giong: 'Gần giống nhau' }, lo: (x) => `bỏ lỡ ${x}`,
};
