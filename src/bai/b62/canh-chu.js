import { num } from '../../core/format.js';
import { MAT, MOI_PHUT, PHUT, TOT_NHAT } from './canh.js';

const tr = (x) => num(x / 1000, 1);
export const CHU = [
  'Key là một chuỗi ký tự nên ai cũng copy được, còn bản của bạn vẫn nằm yên. Công ty chứng khoán chỉ kiểm tra key, nên lệnh của kẻ lạ cũng được nhận như lệnh của bạn.',
  `Kẻ lạ không cần rút tiền. Chúng bắt tài khoản của bạn mua đắt của chúng rồi bán rẻ lại cho chúng. Hợp đồng về chỗ cũ, còn mỗi phút bạn mất ${num(MOI_PHUT)} nghìn đồng.`,
  `Xóa file, đổi mật khẩu hay tắt laptop đều không đụng tới bản sao, nên tiền vẫn mất. Tới phút thứ ${PHUT} key bị hủy thì lệnh lạ mới dừng, mất ${tr(MAT)} triệu. Hủy key trước tiên thì chỉ mất ${tr(TOT_NHAT)} triệu.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: lộ key thì mất tiền thế nào', ban: 'Bạn', keLa: 'Kẻ lạ', congTy: 'Công ty chứng khoán', tkBan: 'TK của bạn', tkLa: 'TK của chúng', lenh: 'mua 1', nhan: 'được nhận', hopDong: '1 hợp đồng',
  muaDat: 'bạn mua, trả giá cao', banRe: 'bạn bán, nhận giá thấp', nhanVe: 'bạn nhận lại', thay: 'Công ty chứng khoán nhìn thấy', matPhut: (x) => `mất ${x} nghìn`, moiO: 'mỗi ô là 1 phút', trieu: (x) => `mất ${x} triệu`,
  viec: { xoaTep: 'Xóa file', matKhau: 'Đổi mật khẩu', tatMay: 'Tắt laptop', xoaKhoa: 'Hủy key' },
};
