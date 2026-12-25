import { SAU, TRUOC } from './canh.js';
import { HAN } from './mo-phong.js';

const n = SAU.khoi.filter((k) => k.loai === 'lai').length;
export const CHU = [
  `Chưa rõ thuật toán thì phần nào cũng phải làm theo phỏng đoán. Tới tuần ${HAN} thuật toán mới rõ, và ${n} trong 4 phần đã làm không khớp với nó.`,
  `Bạn phải làm lại ${n} phần đó cho vừa thuật toán, mất thêm ${SAU.lamLai} tuần. Hệ thống chạy được ở tuần ${SAU.tong}, trễ hạn ${SAU.tong - HAN} tuần.`,
  `Làm thuật toán trước thì bạn biết mỗi phần phải ra sao rồi mới làm. Vẫn năm việc đó, xong đúng tuần ${TRUOC.tong} và không phải làm lại phần nào.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: vì sao phải định hình thuật toán trước', sau: 'Để thuật toán làm sau cùng', truoc: 'Làm thuật toán trước tiên', tt: 'Thuật toán', chuaRo: 'Thuật toán chưa rõ',
  phan: { kho: 'Database', api: 'API', gia: 'Giá', so: 'Log lệnh' }, lai: 'làm lại', lichSau: 'Thuật toán sau cùng', lichTruoc: 'Thuật toán trước tiên', tuan: (n) => `tuần ${n}`, han: (n) => `hạn ${n} tuần`,
};
