// Chữ của bảy phần mềm và tám đề xuất. Phần tính ở mo-phong.js chỉ dùng id và thứ tự; bản tiếng Anh ở chu.en.js giữ đúng cấu trúc này.
export const NHOM = {
  nn: ['Bạn tự quyết, tự đặt lệnh', 'Phần mềm chỉ đưa thông tin.'],
  dl: ['Bạn dặn trước, phần mềm đặt lệnh', 'Bạn đặt sẵn điều kiện, phần mềm canh rồi làm theo.'],
  mn: ['Phần mềm chọn lệnh, bạn duyệt', 'Nó nghĩ ra lệnh rồi chờ bạn đồng ý.'],
  mm: ['Phần mềm tự quyết, tự đặt lệnh', 'Không có bạn ở đó nó vẫn chạy.'],
};
// Tên từng dạng theo cách chia của sách, tr. 14–15.
export const LOAI = {
  loc: 'Stock screener', datlich: 'Đặt lịch mở, đóng vị thế', dexuat: 'Đề xuất giao dịch',
  thamso: 'Cấu hình tham số', nhieulop: 'Giao dịch nhiều lớp tài sản', tudong: 'Tự động hoàn toàn',
};
// ten: tên bán. rao: lời quảng cáo. chu: hướng dẫn sử dụng ghi gì. sang: chuyện xảy ra trong hai giờ bạn đi vắng.
export const MAY = {
  san: { ten: 'Săn Mã', rao: 'Quét 1.600 mã, không cần ngủ', chu: 'Săn Mã. Mỗi tối gửi email danh sách các mã có lợi nhuận tăng ba quý liền.', sang: 'Tối qua nó đã gửi danh sách 12 mã, email vẫn nằm trong hộp thư.' },
  chan: { ten: 'Lá Chắn', rao: 'Giữ tiền cho bạn từng giây', chu: 'Lá Chắn. Bạn cài sẵn: giá giảm 7% so với giá mua thì bán hết.', sang: '9 giờ 42, giá chạm mức giảm 7%. Nó bán 1.000 cổ phiếu, đúng như bạn đã cài.' },
  van: { ten: 'Cố Vấn', rao: 'Báo điểm mua chuẩn tới từng phút', chu: 'Cố Vấn. Nhắn cho bạn “Nên mua 1 hợp đồng ở 1.250, bấm OK”. Bạn không bấm thì nó không đặt lệnh.', sang: 'Nó gửi ba tin nhắn chờ bạn bấm OK. Cả ba đều đã hết hạn.' },
  lai: { ten: 'Tay Lái', rao: 'Bạn luôn là người cầm lái', chu: 'Tay Lái. Tự mua bán cả ngày. Có thanh trượt để bạn chỉnh mức stop-loss trong lúc nó đang chạy.', sang: 'Nó gửi 14 lệnh với mức stop-loss mặc định, vì không có ai chạm vào thanh trượt.' },
  doi: { ten: 'Song Hành', rao: 'Hai thị trường, một cỗ máy', chu: 'Song Hành. Khi hợp đồng VN30 đắt hơn rổ cổ phiếu VN30, nó tự mua rổ và bán hợp đồng cùng lúc.', sang: 'Có hai lần giá lệch nhau. Cả hai lần, lệnh ở hai thị trường đều đi trong cùng một giây.' },
  da: { ten: 'Sắt Đá', rao: 'Kỷ luật thép, không cảm xúc', chu: 'Sắt Đá. Tự chạy hoàn toàn. Muốn đổi một con số thì phải chạy lại backtest rồi cài bản mới.', sang: 'Nó gửi 9 lệnh, như mọi ngày.' },
  den: { ten: 'Đèn Vàng', rao: 'Bắt mã vượt đỉnh trong chớp mắt', chu: 'Đèn Vàng. Tô vàng trên bảng giá những mã vừa vượt đỉnh 52 tuần.', sang: 'Có sáu mã được tô vàng trên bảng giá, nhưng không ai ngồi xem.' },
};
export const HUONG = { mua: 'Mua', ban: 'Bán' };
// Tám đề xuất của Cố Vấn, cùng thứ tự với DE_XUAT ở mo-phong.js: lúc nào, và lúc đó có tin gì.
export const DE_XUAT = [
  ['Thứ Hai 09:40', 'Sáng nay không có tin gì lớn.'],
  ['Thứ Hai 13:55', 'Trên các diễn đàn, người ta đang rủ nhau mua.'],
  ['Thứ Ba 10:20', 'Hôm qua giá vừa tăng mạnh.'],
  ['Thứ Ba 14:05', 'Không có tin mới. Hai lệnh gần nhất của Cố Vấn đều lỗ.'],
  ['Thứ Tư 09:35', 'Báo viết thị trường đang “quá nóng”.'],
  ['Thứ Tư 13:40', '14 giờ hôm nay có công bố lãi suất. Cố Vấn không đọc tin.'],
  ['Thứ Năm 10:10', 'Hôm qua giá rơi mạnh sau tin lãi suất.'],
  ['Thứ Sáu 09:50', 'Không có tin gì lớn.'],
];
