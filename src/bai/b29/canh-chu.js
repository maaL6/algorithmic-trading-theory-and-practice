import { demMu, SU_THAT, TONG } from './mo-phong.js';
import { num } from '../../core/format.js';

export const CHU = [
  'Phiếu lệnh vào quầy rồi quầy im lặng. Sau 2 giây, chương trình báo timeout. Đứng ngoài nhìn vào, bạn chỉ biết có vậy.',
  `Mở quầy ra thì có ba khả năng. Nếu cứ gửi lại, ${num(demMu('gui-lai').doi)} trong ${num(TONG)} lần bạn có hai lệnh thay vì một. Chỉ ${num(SU_THAT.chua.lan)} lần là gửi lại đúng.`,
  'Hỏi theo request ID trước thì quầy nào cũng nói rõ lệnh đang ở đâu. Chỉ gửi lại khi câu trả lời là không có lệnh, nên lần nào cũng đúng một lệnh.',
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: timeout rồi thì làm gì', mua: 'Mua 1', quay: 'Công ty chứng khoán', chuongTrinh: 'Chương trình của bạn', im: 'Timeout', cho: (s) => `chờ ${s} giây`,
  that: (id, n) => `${{ khop: 'Đã khớp', cho: 'Đang chờ', chua: 'Chưa tới nơi' }[id]}, ${n} lần`, lenh: (n) => (n ? `${n} lệnh` : 'chưa có lệnh'), dap: { khop: 'đã khớp', cho: 'đang chờ', chua: 'không có' },
};
