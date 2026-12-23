// Lời của sáu khách, ba câu hỏi và bốn tiêu chí chấm. Bản tiếng Anh ở chu.en.js, cùng khóa và cùng thứ tự.
export const TIEU_CHI = ['Có sổ ghi lệnh chứng minh', 'Làm tay không nổi', 'Viết được thành luật', 'Kỳ vọng quá mức'];
export const CAU_HOI = { luat: 'Luật có viết ra giấy được không?', so: 'Sổ ghi lệnh sau khi trừ phí ra sao?', tay: 'Làm tay thì vướng gì?' };
export const LOI_KHACH = {
  moi: { ten: 'Người mới', y: 'Mới chơi ba tháng, đang lãi 40%, muốn bot chạy cả ngày',
    dap: { luat: 'Nhìn biểu đồ thấy đẹp thì em vào. Viết ra thì khó lắm, nhưng bot tự học được mà?', so: '22 lệnh, lãi 40%, chưa trừ phí. Ba tháng đó cả thị trường cũng tăng mạnh.', tay: 'Em còn đi làm. Bot chạy cả ngày thì càng nhiều lệnh càng nhiều lãi chứ ạ?' } },
  quy: { ten: 'Quỹ lớn', y: 'Phải bán 50 triệu cổ phiếu, không biết giá sắp lên hay xuống',
    dap: { luat: 'Được. Bán đều tay, mỗi phiên không quá một phần mười khối lượng khớp. Bán mã gì, khi nào bán thì hội đồng đã quyết rồi.', so: 'Lần trước chúng tôi dồn hết vào 4 phiên, bán hớ hơn 1% so với giá lúc ra quyết định.', tay: 'Chia nhỏ ra thì mỗi phiên 500 lệnh, nửa phút một lệnh, hai mươi phiên liền. Không ai ngồi nổi.' } },
  'ky-su': { ten: 'Kỹ sư phần mềm', y: 'Code rất giỏi, vốn 500 triệu, đang tìm indicator tốt nhất',
    dap: { luat: 'Viết được hết. Tôi lấy một indicator phổ biến rồi cho máy dò bộ tham số đẹp nhất.', so: 'Chưa có lệnh nào. Phải có bot trước rồi mới có lệnh chứ.', tay: 'Tôi chưa tự tay mua bán bao giờ, nên cũng không rõ.' } },
  etf: { ten: 'Quỹ ETF', y: 'Phiên nào cũng mua bán một ít cho khớp với rổ 100 mã của chỉ số',
    dap: { luat: 'Công thức có sẵn rồi. Chỉ số đổi tỷ trọng mã nào thì chúng tôi mua bán mã đó cho khớp.', so: 'Chúng tôi không khoe lãi. Người ta chấm chúng tôi bằng tracking error, tức là độ lệch so với chỉ số, và con số đó vẫn nhỏ.', tay: 'Mỗi phiên một trăm lệnh nhỏ, tính bằng Excel rồi bấm từng lệnh. Tháng nào cũng có lệnh bấm nhầm.' } },
  'tien-si': { ten: 'Tiến sĩ toán', y: 'Có công thức pair trading, đã chứng minh đầy đủ trên giấy',
    dap: { luat: 'Có đủ phương trình. Khi cổ phiếu rẻ hẳn so với hợp đồng VN30 thì mua cổ phiếu, short hợp đồng.', so: 'Chưa chạy trên dữ liệu nào và chưa trừ phí. Nhưng toán thì đúng.', tay: 'Hai leg phải vào cùng lúc, đặt rồi hủy liên tục, làm tay không kịp.' } },
  '12-nam': { ten: 'Nhà đầu tư 12 năm', y: 'Luật mua bán chép kín ba trang vở, có năm lãi có năm lỗ',
    dap: { luat: 'Ba trang vở ghi khi nào mua, khi nào bán, mỗi lệnh bao nhiêu tiền. Ai đọc cũng làm được y như tôi.', so: '640 lệnh, trừ phí rồi còn lãi trung bình 0,5% mỗi lệnh. Có hai năm lỗ.', tay: 'Cứ mười tín hiệu thì tôi kịp bốn, vì tôi còn đi dạy.' } },
};
