import { num, pct } from '../../core/format.js';
import { BANG, CAN, DUOC, LUOT, MAT, THUC, TP } from './canh.js';
import { CAT, PHI, SO_NGAY } from './mo-phong.js';

const thang = LUOT.filter((v) => v.thang).length, lo = BANG.map((b) => -b.moiVong);
export const CHU = [
  `Stop-loss ${CAT} điểm, take-profit ${TP} điểm, chi phí ${PHI} điểm. Lần thắng chỉ còn được ${num(DUOC)} điểm, lần thua thì mất ${num(-MAT)} điểm, vì thua cũng phải trả chi phí.`,
  `Giá vào cách mức lãi ${TP} điểm mà chỉ cách mức lỗ ${CAT} điểm, nên giá hay chạm mức lỗ trước. ${LUOT.length} lần đầu chỉ thắng ${thang}. Tính cả ${SO_NGAY} ngày thì thắng ${pct(THUC)}, mà phải ${pct(CAN)} mới hòa vốn.`,
  `Đẩy take-profit ra xa thì cần thắng ít lần hơn, nhưng số lần thắng thật cũng giảm theo. Khi giá không có xu hướng, mức nào cũng lỗ từ ${num(Math.min(...lo), 1)} tới ${num(Math.max(...lo), 1)} điểm mỗi round trip, xấp xỉ chi phí.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: cộng chi phí vào take-profit vẫn lỗ', motLan: 'Một lần thắng, một lần thua (điểm)', phi: (x) => `phí ${x}`, truPhi: 'cột: còn lại sau chi phí', nhieuLan: (n) => `${n} round trip đầu tiên (điểm)`,
  thang: (n) => `thắng ${n} lần`, thua: (n) => `thua ${n} lần`, tong: (a, b) => `cần thắng ${a}, thực tế ${b}`, truc: 'Tỷ lệ thắng', trucX: 'take-profit, điểm', can: 'cần có để hòa vốn', thuc: 'thực tế',
};
