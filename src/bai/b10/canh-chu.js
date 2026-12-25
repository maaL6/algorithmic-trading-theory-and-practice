import { num } from '../../core/format.js';
import { A, B, NAM, PHI_TUAN, TUAN } from './canh.js';
import { PHI } from './mo-phong.js';

export const CHU = [
  `Cùng 100 triệu trong một tuần. Cổ phiếu phải chờ về nên chỉ kịp ${TUAN.cs.length} round trip. Phái sinh vào ra ngay trong ngày, A làm ${TUAN.ps.length} round trip, nên phí mỗi lần rẻ hơn mà cộng lại thành ${num(PHI_TUAN.ps, 2)} triệu, so với ${num(PHI_TUAN.cs, 2)}.`,
  `A chạy phái sinh cả năm. Mỗi round trip lãi ${num(A.lai, 2)} triệu mà trả ${num(PHI.ps, 2)} triệu phí, nên càng giao dịch thì phí càng bỏ xa tiền lãi. Sau ${num(A.vong)} round trip, A lỗ ${num(-NAM.a.con)} triệu.`,
  `B trả đúng mức phí đó, nhưng mỗi round trip lãi ${num(B.lai, 2)} triệu nên tiền lãi luôn nằm trên phí. Chỉ ${num(B.vong)} round trip là còn ${num(NAM.b.con)} triệu. Giao dịch nhiều chỉ nhân kết quả của một lần lên.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: phí mỗi lần rẻ mà cả năm vẫn đắt', cho: { cs: 'Cổ phiếu', ps: 'Phái sinh' }, phiCua: { cs: 'Phí cổ phiếu, triệu đồng', ps: 'Phí phái sinh, triệu đồng' },
  namA: 'A trên phái sinh, triệu đồng', namB: 'B trên phái sinh, triệu đồng', truc: 'số round trip', trieu: (x) => x, lai: (x) => `lãi ${x}`, phi: (x) => `phí ${x}`,
};
