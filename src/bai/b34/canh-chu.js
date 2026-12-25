import { num } from '../../core/format.js';
import { DUNG, LEO, THA } from './canh.js';
import { A, diem, LUOT, N, O_DINH, oCua, TONG } from './mo-phong.js';

const p = (k) => `${num(diem('lai', k), 2)}%`, [i, j] = oCua(LEO.duong[0]), [a, b] = oCua(O_DINH);
export const CHU = [
  `Hill climbing bắt đầu ở N = ${N[i]}, α = ${num(A[j], 1)}%. Mỗi lần nó chạy bốn ô kề rồi bước sang ô lãi cao nhất. Sau ${num(LEO.mo.length)} lần chạy, không ô kề nào cao hơn ${p(DUNG)} nên nó dừng.`,
  `Grid search chạy đủ ${num(TONG)} ô và thấy đỉnh cao nhất ở chỗ khác: N = ${N[a]}, α = ${num(A[b], 1)}%, lãi ${p(O_DINH)}. Người leo không biết đỉnh đó vì chỉ nhìn được bốn ô quanh mình. Đổi lại, một đêm chỉ kịp chạy ${LUOT} ô.`,
  `Thả người leo vào cả ${num(TONG)} ô. Họ dồn về ${num(THA.dinh)} đỉnh khác nhau, chấm càng to thì càng đông, và chỉ ${num(THA.toi)} người tới được đỉnh cao nhất. Xuất phát ở đâu gần như quyết định bạn dừng ở đâu.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: hill climbing trên bản đồ tham số', dau: ['Chỉ thấy bốn ô kề', 'Mở hết bản đồ', 'Thả người leo vào mọi ô'], lai: (x) => `lãi ${x}%`, lan: (n) => `đã chạy ${n} ô`, ket: 'hết đường lên',
  toi: (a, b) => `${a}/${b} tới đỉnh`, dinh: (n) => `dừng ở ${n} đỉnh`, truc: 'Ngang: N. Dọc: α, %. Càng sáng càng lãi',
};
