// Chữ của mô phỏng: bốn câu hỏi, bốn cơ hội, câu trả lời, tên các mức chậm. Khóa phải khớp với mo-phong.js, bản tiếng Anh ở chu.en.js.
export const TEN_HOI = {
  phi: 'Làm trọn một lượt thì tốn bao nhiêu phí?',
  gio: 'Mua xong thì bao lâu sau bán được?',
  ban: 'Mình có thật sự bán được ở bên giá cao không?',
  tien: 'Bán xong, tiền có quay về để làm lượt nữa không?',
};
export const CHU_HO = {
  btc: { ten: 'Bitcoin, Hàn Quốc và Mỹ', y: 'Một bitcoin ở sàn Mỹ giá 100, còn ở sàn Hàn Quốc giá 150 (đã quy về cùng một loại tiền).' },
  'hai-san': { ten: 'Cổ phiếu niêm yết hai nơi', y: 'Cùng một cổ phiếu, ở sàn New York giá 100,0 đô la, ở sàn London giá 100,5 đô la (đã quy đổi).' },
  cao: { ten: 'Hợp đồng VN30 đắt hơn rổ', y: 'Hợp đồng VN30 ở 1.254 điểm, rổ 30 cổ phiếu ở 1.250 điểm. Tới ngày đáo hạn thì hai giá phải bằng nhau.' },
  thap: { ten: 'Hợp đồng VN30 rẻ hơn rổ', y: 'Vào một ngày khác, hợp đồng VN30 ở 1.240 điểm, rổ 30 cổ phiếu ở 1.250 điểm. Tới ngày đáo hạn thì hai giá phải bằng nhau.' },
};
export const TRA_LOI = {
  btc: { phi: 'Khoảng 0,5% cho phí của hai sàn và phí chuyển coin, rất nhỏ so với mức chênh 50%.', gio: 'Chuyển coin sang Hàn Quốc mất chừng một giờ. Trong lúc đó giá có thể đổi, nhưng mức chênh 50% thì còn dư nhiều.', ban: 'Được. Bên Hàn Quốc đang có rất nhiều người muốn mua.', tien: 'Không. Bạn nhận tiền won trong tài khoản ở Hàn Quốc, mà việc chuyển tiền ra khỏi nước này bị hạn chế.' },
  'hai-san': { phi: 'Khoảng 0,3% cho cả mua lẫn bán.', gio: 'Hai sàn đang cùng mở cửa. Hệ thống gửi hai lệnh cách nhau một giây.', ban: 'Được. Bạn có sẵn một ít cổ phiếu này ở cả hai nơi.', tien: 'Có. Cuối ngày bạn chuyển cổ phiếu và tiền giữa hai nơi cho cân lại.' },
  cao: { phi: 'Khoảng 0,375%, gồm 0,35% cho rổ cổ phiếu và 0,025% cho hợp đồng.', gio: 'Hệ thống mua đủ 30 cổ phiếu và bán hợp đồng trong vòng một phút.', ban: 'Được. Hợp đồng thì lúc nào cũng bán được, không cần có hàng trước.', tien: 'Có. Hợp đồng đáo hạn xong thì bạn bán rổ cổ phiếu là tiền về.' },
  thap: { phi: 'Khoảng 0,375%, gồm 0,35% cho rổ cổ phiếu và 0,025% cho hợp đồng.', gio: 'Riêng việc mua hợp đồng thì chỉ mất vài giây.', ban: 'Không. Bên giá cao là rổ 30 cổ phiếu mà bạn không có sẵn, và ở Việt Nam hiện chưa short sell cổ phiếu được.', tien: 'Có, nếu bạn làm được cả mua lẫn bán.' },
};
export const TEN_TRE = { 1: '1 giây', 60: '1 phút', 300: '5 phút', 600: '10 phút', 3600: '1 giờ', 21600: '6 giờ', 86400: '1 ngày' };
