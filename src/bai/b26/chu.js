// Chữ của phần chạy thử. chu.en.js phải giữ đúng cấu trúc này, vì mo-phong.js lấy chữ theo tên trường.
export const CHU_GOI = {
  TT: ['Dữ liệu thị trường', 'Mẫu: 09:20:05, khớp giá 1.251,8, khối lượng 4 hợp đồng, bid 1.251,7, ask 1.251,9'],
  BC: ['Báo cáo tài chính', 'Mẫu: quý III, doanh thu 820 tỷ, lãi 64 tỷ, nợ 310 tỷ'],
  CT: ['Cổ tức và cổ phiếu thưởng', 'Mẫu: mã Q, cứ giữ 1 cổ phiếu thì được thưởng thêm 1, giá chia đôi từ ngày 1/10'],
  VM: ['Dữ liệu vĩ mô', 'Mẫu: lạm phát, lãi suất và tỷ giá của tháng 9'],
  HH: ['Giá hàng hóa', 'Mẫu: giá đóng cửa đêm qua của dầu, vàng, cà phê'],
  CS: ['Chỉ số thị trường', 'Mẫu: 14:00, VN-Index tăng 2,4% so với hôm qua'],
  NN: ['Giao dịch khối ngoại', 'Mẫu: hôm qua nhà đầu tư nước ngoài mua nhiều hơn bán 120 tỷ'],
  TH: ['Giao dịch thỏa thuận', 'Mẫu: mã S, 2 triệu cổ phiếu, giá do hai bên tự hẹn với nhau'],
  NB: ['Giao dịch nội bộ', 'Mẫu: giám đốc công ty R khai đã mua 500.000 cổ phiếu'],
};

export const CHU_TT = {
  da: ['Momentum', 'Mỗi phút, so giá hợp đồng tương lai VN30 với giá trung bình của 20 phút vừa qua. Giá cao hơn trung bình thì mua, thấp hơn thì bán, tới 14:25 thì đóng hết vị thế.'],
  re: ['P/E thấp', 'Ngày đầu tiên của mỗi quý, xếp 100 cổ phiếu theo [[pe|P/E]] rồi mua 10 mã có P/E thấp nhất, giữ trong ba tháng.'],
  manh: ['Vượt thị trường', '14:00 mỗi ngày, mua những mã đang tăng nhiều hơn thị trường, đồng thời [[vitheban|short]] hợp đồng tương lai VN30 để [[phongho|hedge]] phần lên xuống chung của cả thị trường.'],
};

export const KHONG = 'Không có dữ liệu';
// Mỗi dòng là [thuật toán kiểm tra gì, kết quả]. thieu…, nham và xong là lời nhận xét ở cuối.
export const CHAY = {
  da: {
    gia: ['9:20, giá hợp đồng VN30 là bao nhiêu?', '1.251,8'],
    tb: ['Trung bình 20 phút vừa qua là bao nhiêu?', '1.250,4'],
    hon: ['Giá đang cao hơn trung bình', 'Mua 1 hợp đồng'],
    ra: ['Đã tới 14:25', 'Bán 1 hợp đồng để đóng vị thế'],
    thieuGia: 'Không có giá thì thuật toán không tính được trung bình, cũng không biết nên mua hay bán.',
    xong: 'Cả ngày, thuật toán chỉ hỏi đi hỏi lại đúng một câu: giá đang là bao nhiêu.',
  },
  re: {
    gia: ['Giá mã Q sáng nay là bao nhiêu?', '25.000 đồng, hôm qua là 50.000'],
    lai: ['Một năm, mỗi cổ phiếu Q lãi bao nhiêu?', '5.000 đồng, theo báo cáo quý trước'],
    peSai: ['P/E của Q là 25.000 ÷ 5.000 = 5', 'Thấp nhất trong 100 mã'],
    muaQ: ['Lệnh gửi đi', 'Mua mã Q'],
    thuong: ['Hôm nay có mã nào thưởng cổ phiếu không?', 'Q thưởng thêm 1 cho mỗi cổ phiếu'],
    laiMoi: ['Lãi trên mỗi cổ phiếu Q sau khi chia lại', '2.500 đồng, thay vì 5.000'],
    peDung: ['P/E của Q là 25.000 ÷ 2.500 = 10', 'Ở khoảng giữa 100 mã'],
    muaKhac: ['Lệnh gửi đi', 'Mua 10 mã có P/E thấp hơn Q'],
    thieuGia: 'P/E là giá chia cho lãi. Không có giá thì phép chia này thiếu mất tử số.',
    thieuLai: 'P/E là giá chia cho lãi. Không biết lãi thì không tính được, mà dữ liệu giá thì không cho biết công ty lãi bao nhiêu.',
    nham: 'Không có dòng nào báo lỗi, vậy mà thuật toán đã mua nhầm. Hôm nay ai giữ 1 cổ phiếu Q cũng được thưởng thêm 1, nên giá chia đôi. Lãi tính trên mỗi cổ phiếu cũng phải chia đôi, còn 2.500 đồng. P/E thật vẫn là 10, tức là Q không hề rẻ đi.',
    xong: 'Giá Q giảm một nửa chỉ vì số cổ phiếu tăng gấp đôi. Nhờ có dữ liệu cổ phiếu thưởng, thuật toán biết chuyện đó nên không mua nhầm.',
  },
  manh: {
    r: ['14:00, mã R tăng bao nhiêu so với hôm qua?', '+2,1%'],
    chiSo: ['Cả thị trường tăng bao nhiêu?', '+2,4%'],
    boR: ['Mã R tăng ít hơn thị trường 0,3 điểm phần trăm', 'Bỏ qua R'],
    muaS: ['Mã S tăng 3,0%, hơn thị trường 0,6 điểm phần trăm', 'Mua S, short hợp đồng VN30'],
    thieuGia: 'Chưa có giá của từng mã thì chưa có gì để so sánh.',
    thieuChiSo: 'Mã R tăng 2,1%, nhìn có vẻ mạnh. Nhưng nếu cả thị trường tăng 3% thì R lại là mã yếu. Không có chỉ số để so sánh nên thuật toán không mua gì cả.',
    xong: 'Mã R tăng 2,1% mà vẫn bị loại, vì cả thị trường tăng tới 2,4%. Phải có chỉ số thị trường thì mới biết được điều này.',
  },
};
