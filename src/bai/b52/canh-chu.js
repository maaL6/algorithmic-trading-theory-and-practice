import { num } from '../../core/format.js';
import { LUI } from './canh.js';
import { BUOC, gio, GIU, SO, TIN_MAU as T } from './mo-phong.js';

export const CHU = [
  `Giá tăng xong ${num(BUOC)} điểm rồi tin mới lên, lúc ${gio(T.t)}. Trong tin, họ ghi là đã long ở ${num(T.khoe, 1)}, mức giá của ${T.t - LUI} phút trước. Đăng kiểu này thì tin nào cũng thắng.`,
  `Bạn thấy tin rồi mới mua, nên khớp ở ${num(T.gia, 1)}. Phần của bạn chỉ là ${GIU} phút sau đó, giá đi đâu không ai biết trước. Lần này trừ phí xong bạn lỗ ${num(-T.ban, 1)} điểm.`,
  `Theo đủ ${num(SO.tin)} tin thì bảng thành tích của nhóm cộng đều lên ${num(SO.nhom)} điểm, vì tin nào cũng ghi giá cũ. Tài khoản của bạn lỗ ${num(-SO.ban, 1)} điểm, gần đúng bằng tiền phí.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: tin báo lệnh đăng sau khi giá đã chạy', gia: 'Giá hợp đồng VN30, điểm', thay: (g) => `${g}, Thầy Cuội`, tin: (g, d) => `Đã LONG ở ${g}! Đang lãi ${d} điểm`, luc: (g) => `giá lúc này ${g}`, diem: (x) => `${x} điểm`, hoGhi: (g) => `họ ghi mua ${g}`,
  banMua: (g) => `bạn mua ${g}`, thoat: (g) => `thoát ${g}`, cong: 'Lãi lỗ cộng dồn, điểm', sauTin: (n) => `sau ${n} tin`, nhom: 'nhóm đăng', taiKhoan: 'tài khoản của bạn',
};
