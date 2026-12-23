// Chữ đi kèm luật tự động và sáu loại lỗi. chu.en.js phải giữ đúng cấu trúc này.
export const CHU_LUAT = {
  bien: ['Ngoài trần sàn', 'Đánh dấu giá cao hơn 1.284 hoặc thấp hơn 1.116.'],
  sd: ['Quá 3 độ lệch chuẩn', 'Đánh dấu giá cách trung bình quá 3 lần độ lệch chuẩn. Độ lệch chuẩn cho biết các giá thường nằm gần hay xa mức trung bình.'],
  tv: ['Xa trung vị', 'Đánh dấu giá cách trung vị quá 10 điểm. Trung vị là giá đứng giữa khi xếp từ thấp tới cao.'],
};
export const CHU_LOI = {
  gio: ['Sai giờ, dòng 02:07', 'Đây là phút 09:07 bị ghi theo giờ UTC, chậm hơn giờ Việt Nam 7 tiếng, còn giá và khối lượng thì y hệt. Khi sắp xếp theo giờ, dòng này nhảy lên đầu bảng.'],
  trung: ['Trùng, hai dòng 09:02', 'Hai dòng giống nhau tới từng con số, nên khi lấy trung bình ba dòng trước, có một phút bị tính hai lần.'],
  thieu: ['Thiếu phút 09:03', 'Không có dòng nào báo lỗi cả. Phải nhìn cột giờ bạn mới thấy có một phút bị nhảy qua.'],
  go: ['Gõ sai giá lúc 09:05', 'Bảng ghi 1.130,4 trong khi giá đúng là 1.200,4. Giá này vẫn nằm giữa sàn và trần, nên luật kiểm tra trần sàn không phát hiện được.'],
  tran: ['Vượt giá trần lúc 09:08', 'Giá 1.292,0 cao hơn giá trần 1.284. Sàn giao dịch không cho khớp ở mức đó, nên không cần đối chiếu cũng biết là sai.'],
  bang: ['Giá đóng băng từ 09:12 tới 09:14', 'Ba phút liền giá đứng yên ở mức của 09:11, trong khi mỗi phút vẫn có hơn 3.500 hợp đồng được khớp. Thị trường vẫn chạy, chỉ có hệ thống ghi giá bị kẹt.'],
};
