// Chữ nằm trong mô phỏng và trong code Python. Bản tiếng Anh ở chu.en.js, cùng khóa.
// Tên hàm, tên biến, khóa dict trong code là tiếng Anh ở cả hai bản, chỉ docstring, ghi chú và tên test là khác nhau.
export const TEN_CHO = { vang: 'Cổ phiếu vắng', dong: 'Hợp đồng sôi động' };

export const CODE = {
  mau: `Broker giả lập gọi hàm này mỗi khi có một giá mới.

    order: {"side": "BUY" hoặc "SELL", "price": 1199.5, "remaining": 3, "placed_at": 100}
    tick: {"price": 1199.4, "volume": 10, "time": 104}

    Trả về số hợp đồng khớp được ở tick này, 0 nếu chưa khớp.
    Lệnh đã hủy thì không được đưa vào đây.`,
  coTruoc: 'giá này có trước khi lệnh được đặt',
  chiCham: 'giá mới chạm thì chưa chắc đã tới lượt mình',
};

export const TEST = {
  xuyen: 'Mua ở 1199.5, giá xuống 1199.4',
  cham: 'Mua ở 1199.5, giá chỉ chạm 1199.5',
  chamGoiY: 'Ở đúng mức giá đó, ai xếp hàng trước bạn thì được khớp trước.',
  motPhan: 'Giá xuống 1199.3 nhưng tick này chỉ khớp 2 hợp đồng',
  giaCu: 'Giá 1198.0 có từ giây 99, lệnh đặt lúc giây 100',
  giaCuGoiY: 'Lệnh không thể khớp với một giá đã qua.',
  cungGiay: 'Giá 1198.0 và lệnh cùng ở giây 100',
  cungGiayGoiY: 'Trong cùng một giây thì không biết giá này có trước hay sau lệnh, nên không tính.',
  ban: 'Bán ở 1199.5, giá lên 1199.6',
  banChuaToi: 'Bán ở 1199.5, giá 1199.5 rồi 1199.2',
};
