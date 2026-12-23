// Tên năm việc, hai thuật toán và lý do phải làm lại. Số tuần nằm ở mo-phong.js. Bản tiếng Anh ở chu.en.js, cùng khóa.
export const CHU_VIEC = {
  tt: { ten: 'Định hình thuật toán', y: 'Mua bán gì, dựa vào dữ liệu nào, bao lâu quyết định một lần.' },
  kho: { ten: 'Dựng database', y: 'Lưu giá, khối lượng và báo cáo tài chính cũ, đã làm sạch.' },
  api: { ten: 'Nối API đặt lệnh', y: 'Để hệ thống gửi lệnh, hủy lệnh và xem được số dư.' },
  gia: { ten: 'Lấy giá thời gian thực', y: 'Để giá mới về tới hệ thống ngay trong phiên.' },
  so: { ten: 'Làm log lệnh', y: 'Ghi lại mọi lệnh, giá khớp và lý do vào lệnh.' },
};
export const CHU_KIEU = {
  ps: { ten: 'Phái sinh ngắn hạn', y: 'Mỗi ngày nó mua bán hợp đồng tương lai VN30 vài lần, mỗi lần chỉ giữ vài phút.',
    vi: { kho: 'Bạn đã lưu giá cuối ngày của cổ phiếu, mà thuật toán này cần từng lần khớp lệnh của hợp đồng VN30.', api: 'Bạn đã nối tài khoản cổ phiếu, giờ phải nối thêm tài khoản phái sinh.', gia: 'Giá đang về mỗi phút một lần, phải đổi sang nhận từng lần khớp lệnh.' } },
  quy: { ten: 'Cổ phiếu theo quý', y: 'Mỗi quý nó chọn 20 cổ phiếu có lợi nhuận tăng tốt nhất rồi giữ tới quý sau.',
    vi: { kho: 'Bạn đã lưu giá, mà thuật toán này cần báo cáo tài chính nhiều năm của cả nghìn doanh nghiệp.', api: 'Bạn đã nối tài khoản phái sinh, giờ phải nối lại sang tài khoản cổ phiếu.', gia: 'Ba tháng nó mới quyết định một lần nên không dùng tới giá từng giây.' } },
};
