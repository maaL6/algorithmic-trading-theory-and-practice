import { num, pct } from '../../core/format.js';
import { hetTien, NGUOC, TB, VON, VON_DU, XUOI } from './canh.js';
import { NAM, SACH } from './mo-phong.js';

export const chu = () => [
  `Vốn ${num(VON, 2)} tỷ, return trung bình ${pct(TB)} mỗi năm. Nếu năm nào cũng lãi đều ${SACH.lai}% thì vốn đứng yên ở vạch vàng. Ở đây có năm lãi, có năm lỗ mà vẫn phải rút tiền sống, nên năm thứ ${XUOI.can} là hết.`,
  `Vẫn ${NAM} con số đó, chỉ đảo ngược thứ tự. Những năm lãi lớn tới trước, vốn dày lên rồi mới gặp năm lỗ, nên sau ${NAM} năm vẫn còn ${num(NGUOC.von[NAM], 1)} tỷ theo giá hôm nay. Return trung bình y như cũ.`,
  `Không ai biết trước mình gặp thứ tự nào. Có ${num(VON, 2)} tỷ thì ${hetTien(VON)} trong 100 người hết tiền trong ${NAM} năm. Có ${num(VON_DU, 1)} tỷ thì chỉ còn ${hetTien(VON_DU)} người, vì vốn dày chịu được mấy năm lỗ đầu.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: thứ tự năm lãi, năm lỗ quyết định tiền còn hay hết', lai: 'Return từng năm', lai2: 'Return, đảo thứ tự', tb: (x) => `trung bình ${x}`, von: 'Vốn còn lại, tỷ đồng', nam: 'năm',
  can: (n) => `hết ở năm ${n}`, con: (x) => `còn ${x} tỷ`, vonLa: (x) => `Vốn ${x} tỷ`, het: (n) => `${n} người hết tiền`, moiHinh: (n) => `Hình xám là người hết tiền, lúc đầu có ${n}`,
};
