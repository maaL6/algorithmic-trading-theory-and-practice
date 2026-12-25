import { num } from '../../core/format.js';
import { CAT, GAN, PHUT, tr } from './canh.js';
import { CHENH, HD, MAT_HET, MAT_VONG, PHI, VON } from './mo-phong.js';

const [nam, hai, ba] = CAT;
export const CHU = [
  `Thuật toán bị lỗi mua ${HD} hợp đồng ở giá ask rồi bán ngay ở giá bid, mỗi giây một vòng. Mỗi vòng mất ${num(CHENH, 1)} điểm chênh lệch và ${num(PHI, 1)} điểm thuế phí, tức ${num(MAT_VONG)} đồng.`,
  `Từng vòng thì nhỏ, nhưng nó lặp không nghỉ. Sau ${PHUT[0].p} phút vốn còn ${num(PHUT[0].con, 1)} triệu, sau ${PHUT[1].p} phút còn ${num(PHUT[1].con, 1)}. Khi hết margin để mua tiếp thì 100 triệu chỉ còn ${num(tr(VON - MAT_HET))}.`,
  `Phóng to ${GAN} giây đầu thì thấy chỗ cắt được. Giới hạn ${nam.vong} lệnh mỗi phút khóa sau ${num(nam.s)} giây, mất ${num(nam.mat, 2)} triệu. Giới hạn ${hai.vong} lệnh mất ${num(hai.mat, 2)}, còn giới hạn lỗ ${num(ba.lo * 100)}% mất ${num(ba.mat, 2)}.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: lỗi lặp lệnh và giới hạn tự khóa', lap: 'Mua ở ask, bán ở bid', moiVong: 'Tiền mất mỗi vòng', saGiay: (n) => `sau ${n} vòng`, trieu: (x) => `${x} triệu`,
  von: 'Vốn còn lại, triệu đồng', vonGan: (s) => `Vốn trong ${s} giây đầu, triệu đồng`, con: (x) => `còn ${x}`, phut: (p) => `${p} phút`, giay: (s) => `${s} giây`, lenh: (n, x) => `${n} lệnh: ${x}`, lo: (p, x) => `lỗ ${p}%: ${x}`,
};
