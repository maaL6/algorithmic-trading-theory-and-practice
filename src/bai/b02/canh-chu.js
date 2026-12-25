import { num, pct } from '../../core/format.js';
import { A, B, dem, GIONG_A, NGHIN, SO } from './canh.js';

const a = pct(A.thang / A.n), b = pct(B.thang / B.n);
export const CHU = [
  `Cho ${SO} đồng xu vào lệnh thay thuật toán. Sau ${A.n} lệnh, ${dem(GIONG_A)} đồng xu cũng thắng từ ${a} trở lên, ngang với A. Cứ 1.000 đồng xu thì có khoảng ${NGHIN.a} đồng làm được như vậy.`,
  `Vẫn những đồng xu đó, tung tiếp tới ${num(B.n)} lệnh. Cả chùm khép dần về 50%, kể cả mấy đồng lúc đầu thắng ${a}. Đó là luật số lớn.`,
  `Phóng to đoạn cuối. Tới lệnh thứ ${num(B.n)}, không đồng xu nào đạt ${b} như B. Cứ 1.000 đồng xu thì chỉ khoảng ${NGHIN.b} đồng thắng được chừng đó, nên kết quả của B khó mà do may.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: 60 đồng xu vào lệnh và luật số lớn', truc: 'Win rate', sau: (n) => `sau ${n} lệnh`, soLenh: 'Số lệnh', a: (x) => `A ${x}`, b: (x) => `B ${x}`, bang: (n, m) => `${n} trên ${m} đồng xu`,
};
