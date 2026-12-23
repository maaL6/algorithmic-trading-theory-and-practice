// Chữ của mô phỏng: sáu điều kiện, sáu mã, bốn thời điểm mua. Khóa phải khớp với mo-phong.js, bản tiếng Anh ở chu.en.js.
export const CHU_DK = {
  thang: { ten: 'Đã niêm yết', donVi: 'tháng', loai: 'niêm yết chưa đủ lâu' },
  von: { ten: 'Vốn hóa free float', donVi: 'tỷ đồng', loai: 'vốn hóa free float quá nhỏ' },
  gtgd: { ten: 'Giá trị khớp mỗi phiên', donVi: 'tỷ đồng', loai: 'giá trị khớp quá thấp' },
  kl: { ten: 'Khối lượng khớp mỗi phiên', donVi: 'nghìn cổ phiếu', loai: 'khối lượng khớp quá thấp' },
  fol: { ten: 'Room ngoại đã lấp', donVi: '%', loai: 'room ngoại lấp chưa đủ' },
  pe: { ten: 'P/E', donVi: 'lần', loai: 'P/E quá cao' },
};
export const toiThieu = (x) => `≥${x}`;
export const khoangPE = (x) => `0–${x}`;

export const CHU_MA = {
  nui: { ten: 'Núi', y: 'Nếu là mã mới thì Núi trượt ở ba dòng: khớp 8,6 tỷ, 120 nghìn cổ phiếu và P/E 30. Nhưng Núi đang ở trong rổ nên được dùng ngưỡng nhẹ hơn: 8 tỷ, 100 nghìn cổ phiếu và P/E tới 42.' },
  bien: { ten: 'Biển', y: 'Đây là mã mới duy nhất đạt mọi điều kiện, nên quỹ sẽ phải mua Biển.' },
  rung: { ten: 'Rừng', y: 'Khớp 9,1 tỷ mỗi phiên thì đủ cho mã đang trong rổ, nhưng mã mới phải có từ 10 tỷ.' },
  may: { ten: 'Mây', y: 'Vốn hóa free float chỉ có 1.700 tỷ, trong khi mã nào cũng phải có ít nhất 2.000 tỷ.' },
  gio: { ten: 'Gió', y: 'P/E 31 vẫn dưới mức trần 42 của mã đang trong rổ, nhưng mức trần của mã mới chỉ là 28.' },
  sao: { ten: 'Sao', y: 'Room ngoại mới lấp 76%, trong khi mã đang trong rổ phải lấp từ 80%.' },
};

export const CHU_LUC = {
  som: { ten: 'Ngay bây giờ', khi: 'khi còn 25 phiên' },
  baocao: { ten: 'Sau báo cáo', khi: 'khi còn 16 phiên' },
  congbo: { ten: 'Sau công bố', khi: 'khi còn 10 phiên' },
  cungquy: { ten: 'Cùng lúc với quỹ', khi: 'đúng phiên quỹ mua' },
};
