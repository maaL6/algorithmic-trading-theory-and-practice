// Chữ của tám email và tên bốn luật chia. Phần đúng sai nằm ở mo-phong.js; bản tiếng Anh ở chu.en.js giữ đúng id.
// Khi sửa chữ: email 3, 5, 6 phải có chữ “đặt”; email 1, 4, 6, 7, 8 phải nói tới giá có lợi (bai.test.js kiểm).
export const CHU_THU = {
  1: { tom: 'Mua 1.000.000 cổ phiếu đã chốt', chu: 'Quỹ đã chốt mua 1.000.000 cổ phiếu của một công ty, trong hôm nay. Làm sao mua được giá rẻ nhất?' },
  2: { tom: 'Mua mã vượt đỉnh 20 phiên', chu: 'Mã nào đóng cửa cao hơn mọi mức giá của 20 phiên trước thì mua 2.000 cổ phiếu, giữ năm phiên rồi bán.',
    dung: 'Người làm chiến lược đem luật này đi chạy backtest. Sau này lãi hay lỗ thì đã có người chịu trách nhiệm.',
    sai: 'Người đặt lệnh ngồi chờ cả ngày. Chưa ai nói anh phải mua mã nào, nên không có lệnh nào được gửi đi.' },
  3: { tom: 'Mua đủ 600.000 trước giờ đóng cửa', chu: 'Khách cần đúng 600.000 cổ phiếu mã X trước giờ đóng cửa. Chia thành các phần bằng nhau, cứ năm phút đặt một phần.',
    dung: 'Người đặt lệnh rải đều tới cuối phiên và mua đủ 600.000 cổ phiếu. Cách chia đều theo đồng hồ này tên là TWAP, bài sau bạn sẽ gặp lại.',
    sai: 'Người làm chiến lược hỏi lại: mua để làm gì, sao không mua mã khác? Nhưng khách chỉ cần đủ số cổ phiếu. Hết phiên vẫn chưa mua được gì.' },
  4: { tom: 'Mua mã rẻ hơn giá trị 15%', chu: 'Quét cả sàn. Mã nào rẻ hơn giá trị ước tính ít nhất 15% thì mua 500.000 cổ phiếu mã đó.',
    dung: 'Phần khó là ước tính giá trị và chọn mã, đúng việc của người làm chiến lược. Con số 500.000 khá lớn, nhưng đây vẫn là một ý tưởng kiếm lời.',
    sai: 'Người đặt lệnh mua rất khéo, nhưng anh không biết ước tính giá trị công ty. Anh chọn đại một mã, và bạn ôm 500.000 cổ phiếu mà chưa ai chứng minh là rẻ.' },
  5: { tom: 'Mua 400.000, bằng 10% khối lượng khớp', chu: 'Đặt lệnh mua dần mã Y cho tới khi đủ 400.000 cổ phiếu. Cứ thị trường [[khoplenh|khớp]] 10 cổ phiếu thì mình mua 1.',
    dung: 'Thị trường đông thì mua nhanh, vắng thì mua chậm, đủ 400.000 thì dừng. Cách này tên là POV.',
    sai: 'Người làm chiến lược thấy giá nhích lên nên ngừng mua, bảo chờ giá rẻ hơn. Nhưng mua bao nhiêu và theo nhịp nào thì email đã dặn rồi, anh không được tự đổi.' },
  6: { tom: 'Chờ mua, chờ bán để ăn chênh lệch', chu: 'Suốt phiên, đặt lệnh chờ mua thấp hơn giá hiện tại một chút và lệnh chờ bán cao hơn một chút, mỗi bên 1.000 cổ phiếu. Ăn phần chênh ở giữa.',
    dung: 'Nghe như chuyện đặt lệnh, nhưng phần chênh giữa hai lệnh chính là tiền lãi. Không ai chốt trước là mua hay bán, thuật toán phải tự quyết định suốt phiên. Kiểu này tên là market making.',
    sai: 'Người đặt lệnh hỏi: rốt cuộc tôi phải mua hay bán, tới bao nhiêu thì xong? Không ai trả lời được. Email này mô tả một cách kiếm lời, còn hai lệnh chờ chỉ là công cụ.' },
  7: { tom: 'Mua rổ năm mã, bán hợp đồng VN30', chu: 'Mua một rổ năm cổ phiếu, cùng lúc bán [[hopdongtuonglai|hợp đồng tương lai]] VN30. Rổ này chạy tốt hơn chỉ số bao nhiêu thì ăn bấy nhiêu.',
    dung: 'Lãi hay lỗ là do chọn đúng năm mã hay không. Kiểu mua một bên, bán một bên này gọi là market-neutral, bài 13 sẽ học kỹ.',
    sai: 'Người đặt lệnh mua bán hai bên rất gọn. Nhưng email không nói năm mã nào, mà chọn mã thì không phải việc của anh.' },
  8: { tom: 'Bán 40.000 của mã ít người mua', chu: 'Thuật toán bên chiến lược vừa báo bán 40.000 cổ phiếu mã Z, mã này mỗi ngày chỉ khớp 100.000. Bán vào những giờ mà các ngày trước hay đông người giao dịch, để giá đỡ rơi.',
    dung: 'Bán gì và bán bao nhiêu thì bên chiến lược đã quyết định. Việc còn lại là bán lúc nào để giá đỡ rơi. Chia lệnh theo giờ đông, giờ vắng là cách của VWAP.',
    sai: 'Người làm chiến lược lại bàn xem có nên bán không. Trong lúc đó tín hiệu cũ dần, còn 40.000 cổ phiếu vẫn nằm nguyên.' },
};
export const TEN_LUAT = {
  dat: 'Email có chữ “đặt” thì giao người đặt lệnh',
  re: 'Email nói tới giá có lợi (rẻ, đỡ rơi, ăn chênh lệch) thì giao người làm chiến lược',
  chot: 'Mua bán gì và bao nhiêu đã chốt trước khi thuật toán chạy thì giao người đặt lệnh',
  lon: 'Từ 300.000 cổ phiếu trở lên thì giao người đặt lệnh',
};
