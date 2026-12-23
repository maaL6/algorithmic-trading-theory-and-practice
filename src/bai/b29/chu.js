// Chữ hiện ra trong phần mô phỏng. Bản tiếng Anh ở chu.en.js, phải cùng khóa và cùng thứ tự.
export const SU_THAT = {
  khop: 'Đã khớp, chỉ phản hồi bị mất',
  cho: 'Đang xếp hàng chờ khớp',
  chua: 'Chưa hề tới công ty chứng khoán',
};
export const KET_CUC = {
  dung: { ten: 'Đúng ý bạn', y: 'có 1 lệnh, chương trình biết' },
  doi: { ten: 'Gấp đôi', y: 'có 2 thay vì 1' },
  lech: { ten: 'Ghi nhận sai', y: 'khác với tài khoản' },
  lo: { ten: 'Lỡ lệnh', y: 'lệnh chưa gửi được' },
};
// Mỗi trường hợp: [thứ thật sự có trong tài khoản, thứ chương trình tưởng là có].
export const CACH = {
  'gui-lai': { ten: 'Gửi lại', kq: { khop: ['2 hợp đồng', '1'], cho: ['2 lệnh cùng chờ', '1'], chua: ['1 lệnh', '1'] } },
  'huy-gui': { ten: 'Hủy rồi gửi lại', kq: { khop: ['2 hợp đồng, vì đã khớp thì không hủy được', '1'], cho: ['1 lệnh mới', '1'], chua: ['1 lệnh', '1'] } },
  thoi: { ten: 'Coi như chưa đặt', kq: { khop: ['1 hợp đồng', 'không có gì'], cho: ['1 lệnh đang chờ', 'không có gì'], chua: ['không có gì', 'không có gì'] } },
};
export const TRA_LOI = {
  khop: 'Trả lời: lệnh đã khớp 1 hợp đồng',
  cho: 'Trả lời: lệnh đang chờ, chưa khớp',
  khong: 'Trả lời: không có lệnh nào mang ID này',
  im: 'Câu hỏi cũng bị timeout, không có trả lời',
};
export const VIEC = {
  ghi: { ten: 'Ghi nhận đang giữ 1 hợp đồng', y: 'rồi chạy tiếp' },
  hoi: { ten: 'Chưa làm gì, lát nữa hỏi lại', y: 'hỏi nhiều lần vẫn không được thì báo cho bạn' },
  gui: { ten: 'Gửi lại lệnh', y: 'vẫn dùng request ID cũ' },
  bo: { ten: 'Bỏ qua, chờ tín hiệu sau', y: 'coi như không có lệnh này' },
};
