// Quy định và chi phí giao dịch, tra ngày 23/12/2026. Chú thích cuối dòng “so” ghi đơn vị; tỷ lệ viết dạng thập phân (0.001 = 0,1%).
// Bản tiếng Anh: hien-nay-1.en.js, cùng khóa và cùng so, bai, url, ngayNguon, chac.
export default {
  // ---------- Thuế và phí ----------
  'thue-ban-co-phieu': {
    chuDe: 'Thuế khi bán cổ phiếu',
    bai: [10, 18, 32, 41, 42, 55],
    sach: 'Chỉ có một con số gộp cả thuế lẫn phí cho hai chiều mua bán cổ phiếu là 0,35%, không tách riêng phần thuế', trang: '32',
    nay: 'Người bán nộp thuế 0,1% trên giá trị bán, kể cả khi bán lỗ, còn người mua không phải nộp. Quy định mới từ 01/07/2026 vẫn giữ nguyên mức này.',
    so: 0.001, // tỷ lệ trên giá trị bán, chỉ chiều bán
    nguon: 'Nghị định 253/2026/NĐ-CP, Điều 54, Công báo số 402', url: 'https://congbaocdn.chinhphu.vn/180507251028987904/2026/7/16/469959-1784171413_v1_1784174315_signed.pdf',
    ngayNguon: '2026-07-16', xem: '23/12/2026', chac: 'cao', ghiChu: '',
  },
  'thue-phai-sinh': {
    chuDe: 'Thuế khi giao dịch hợp đồng tương lai',
    bai: [10, 17, 32, 34, 38, 50, 55, 64],
    sach: 'Chỉ có một con số gộp cả thuế lẫn phí hai chiều của phái sinh là 0,12%, không tách riêng phần thuế', trang: '111',
    nay: 'Mỗi lần mua hay bán bạn đều phải nộp thuế, dù lãi hay lỗ. Công thức là 0,1% × giá × 100.000 đồng × tỷ lệ margin ÷ 2. Với tỷ lệ margin 17%, mỗi chiều bạn nộp khoảng 0,0085% giá trị hợp đồng.',
    so: 0.000085, // tỷ lệ trên giá trị hợp đồng, mỗi chiều = 0.001 × 0.17 ÷ 2
    nguon: 'Tạp chí Kinh tế - Tài chính, về Thông tư 87/2026/TT-BTC', url: 'https://thuehaiquan.tapchikinhtetaichinh.vn/chung-khoan-phai-sinh-chiu-thue-tncn-0-1-theo-tung-lan-chuyen-nhuong-161188.html',
    ngayNguon: '2026-07-08', xem: '23/12/2026', chac: 'cao',
    ghiChu: 'Mới đọc bài báo và bản tóm tắt của EY, chưa đọc nguyên văn thông tư. Ví dụ của DNSE (2.000 điểm, thuế 17.000 đồng mỗi chiều) khớp với công thức khi dùng tỷ lệ 17% của VSDC. Con số 0,0085% là web tự tính, và sẽ đổi khi VSDC đổi tỷ lệ margin.',
  },
  'phi-hnx-phai-sinh': {
    chuDe: 'Phí trả sở giao dịch cho hợp đồng VN30',
    bai: [10, 32, 34, 38, 50, 64],
    sach: 'Không tách riêng khoản này, chỉ tính chung vào mức 0,12% hai chiều', trang: '111',
    nay: 'Mỗi lần mua hoặc bán, bạn trả 2.700 đồng cho một hợp đồng.',
    so: 2700, // đồng, một hợp đồng, một chiều
    nguon: 'Biểu giá dịch vụ của SSI', url: 'https://www.ssi.com.vn/khach-hang-ca-nhan/bieu-phi/bieu-gia-dich-vu-giao-dich-chu-dong',
    ngayNguon: '2025-10-10', xem: '23/12/2026', chac: 'cao',
    ghiChu: 'Đã đọc biểu phí của SSI, PHS, DNSE và VPS, cả bốn nơi ghi giống nhau. Chưa thấy con số này trong nguyên văn Quyết định 1541/QĐ-BTC.',
  },
  'phi-vsdc-phai-sinh': {
    chuDe: 'Phí bù trừ cho hợp đồng VN30, trả cho đơn vị bù trừ VSDC',
    bai: [10, 32, 34, 38, 50, 64],
    sach: 'Không tách riêng khoản này, chỉ tính chung vào mức 0,12% hai chiều', trang: '111',
    nay: 'Mỗi lần mua hoặc bán, bạn trả 2.550 đồng cho một hợp đồng. Trước khi thị trường chuyển sang hệ thống KRX năm 2025, khoản này tính theo số hợp đồng giữ qua đêm.',
    so: 2550, // đồng, một hợp đồng, một chiều
    nguon: 'Hướng dẫn phái sinh của DNSE', url: 'https://hdsd.dnse.com.vn/san-pham-dich-vu/sp-giao-dich-chung-khoan-phai-sinh/faq-phai-sinh',
    ngayNguon: null, xem: '23/12/2026', chac: 'cao',
    ghiChu: 'Biểu phí của PHS cũng ghi như vậy. Chưa thấy con số này trong nguyên văn Quyết định 1541/QĐ-BTC.',
  },
  'phi-vsdc-quan-ly-ky-quy': {
    chuDe: 'Phí hằng tháng để đơn vị bù trừ VSDC giữ tiền margin của bạn',
    bai: [32, 38, 50],
    sach: 'Không nhắc tới khoản phí này', trang: '111',
    nay: '0,0024% mỗi tháng tính trên số dư margin cộng dồn, thấp nhất 100.000 đồng và cao nhất 1.600.000 đồng cho mỗi tài khoản một tháng. Với tài khoản nhỏ, riêng 100.000 đồng này có thể đã lớn hơn phí giao dịch.',
    so: 100000, // đồng mỗi tháng, mức thấp nhất
    nguon: 'Biểu phí phái sinh của PHS', url: 'https://www.phs.vn/san-pham-dich-vu/bieu-phi-giao-dich-chung-khoan-phai-sinh-27',
    ngayNguon: null, xem: '23/12/2026', chac: 'cao',
    ghiChu: 'Chưa rõ tháng nào không để margin ở VSDC thì có bị thu mức thấp nhất hay không. Nên hỏi công ty chứng khoán trước khi tính khoản này vào mô phỏng.',
  },
  'phi-ctck-phai-sinh': {
    chuDe: 'Phí công ty chứng khoán thu trên hợp đồng VN30',
    bai: [10, 29, 32, 34, 38, 50, 64],
    sach: 'Không tách riêng khoản này, chỉ tính chung vào mức 0,12% hai chiều', trang: '111',
    nay: 'SSI thu 2.000 đồng mỗi hợp đồng mỗi chiều nếu bạn tự đặt lệnh trực tuyến dưới 100 hợp đồng một ngày, còn DNSE thu 1.000 đồng.',
    so: 2000, // đồng, một hợp đồng, một chiều (SSI trực tuyến, dưới 100 hợp đồng/ngày)
    nguon: 'Biểu giá dịch vụ của SSI', url: 'https://www.ssi.com.vn/khach-hang-ca-nhan/bieu-phi/bieu-gia-dich-vu-giao-dich-chu-dong',
    ngayNguon: '2025-10-10', xem: '23/12/2026', chac: 'vua',
    ghiChu: 'Mới xem được vài công ty nên đây không phải mức trung bình của cả thị trường. SSI giảm còn 1.500 đồng khi giao dịch 100 đến 300 hợp đồng một ngày, và 500 đồng khi trên 300. Biểu phí của VPS áp dụng từ 21/11/2024 ghi 500 đồng, chưa rõ còn đúng không.',
  },
  'tong-phi-phai-sinh-mot-vong': {
    chuDe: 'Tổng thuế và phí cho một round trip hợp đồng VN30',
    bai: [10, 17, 32, 34, 38, 50, 64],
    sach: 'Thuế và phí hai chiều bằng 0,12% giá trị giao dịch, tính tới 03/06/2022', trang: '111',
    nay: 'Nếu dùng SSI, một round trip ở mức 1.705 điểm tốn khoảng 43.500 đồng cho một hợp đồng, tức 0,43 điểm. Tính trên giá trị hợp đồng là 0,026%, tính trên tiền margin là 0,15%, và chưa kể slippage.',
    so: 0.43, // điểm chỉ số, cả hai chiều, chưa có slippage
    nguon: 'Tự cộng từ biểu giá SSI, thuế và phí VSDC', url: 'https://www.ssi.com.vn/khach-hang-ca-nhan/bieu-phi/bieu-gia-dich-vu-giao-dich-chu-dong',
    ngayNguon: '2025-10-10', xem: '23/12/2026', chac: 'cao',
    ghiChu: 'Phép tính: 2 × (14.492,5 thuế + 2.700 sở + 2.550 VSDC + 2.000 SSI) = 43.485 đồng. Ở mức điểm khác thì số điểm phí = 2 × (điểm × 0,000085 + 0,0725). Mức 0,12% của sách nhiều khả năng chia cho tiền margin chứ không chia cho giá trị hợp đồng. Đây là suy luận của web: tr. 112 ghi 0,7 điểm bằng 0,25%, mà hai số này chỉ khớp khi chia cho tiền margin.',
  },
  'phi-moi-gioi-co-phieu': {
    chuDe: 'Phí môi giới khi mua bán cổ phiếu',
    bai: [10, 18, 29, 32, 41, 42],
    sach: 'Không tách riêng khoản này, chỉ tính chung vào mức 0,35% hai chiều, ước tính từ biểu phí 03/2023', trang: '32',
    nay: 'SSI thu 0,15% mỗi chiều nếu bạn tự đặt lệnh trực tuyến, còn đặt qua nhân viên thì mất 0,25% đến 0,35%.',
    so: 0.0015, // tỷ lệ trên giá trị giao dịch, mỗi chiều (SSI trực tuyến)
    nguon: 'Biểu giá dịch vụ của SSI', url: 'https://www.ssi.com.vn/khach-hang-ca-nhan/bieu-phi/bieu-gia-dich-vu-giao-dich-chu-dong',
    ngayNguon: '2025-10-10', xem: '23/12/2026', chac: 'vua',
    ghiChu: 'Mới đọc trực tiếp biểu phí của SSI. Trang của TCBS và VNDIRECT không cho đọc tự động, nên chưa xác nhận được mức khoảng 0,1% mà trên mạng hay nhắc.',
  },
  'tong-phi-co-phieu-mot-vong': {
    chuDe: 'Tổng thuế và phí cho một round trip cổ phiếu',
    bai: [10, 18, 22, 32, 41, 42],
    sach: 'Thuế và phí hai chiều là 0,35%', trang: '32',
    nay: 'Khoảng 0,40% nếu bạn tự đặt lệnh ở SSI, gồm phí 0,15% khi mua, 0,15% khi bán và thuế bán 0,1%. Mua 10 triệu đồng rồi bán lại đúng giá đó, bạn vẫn mất khoảng 40.000 đồng.',
    so: 0.004, // tỷ lệ trên giá trị một chiều, cả vòng, chưa có slippage
    nguon: 'Tự cộng từ biểu giá SSI và thuế 0,1%', url: 'https://www.ssi.com.vn/khach-hang-ca-nhan/bieu-phi/bieu-gia-dich-vu-giao-dich-chu-dong',
    ngayNguon: '2025-10-10', xem: '23/12/2026', chac: 'vua',
    ghiChu: 'Ở công ty thu phí 0,1% mỗi chiều thì tổng chỉ còn 0,30%. Mức 0,35% của sách ứng với phí 0,125% mỗi chiều.',
  },

  // ---------- Thanh toán, bán trong ngày, short sell ----------
  'chu-ky-thanh-toan': {
    chuDe: 'Mua cổ phiếu xong bao lâu thì bán được',
    bai: [10, 17, 18],
    sach: 'Phải đợi 1,5 ngày giao dịch mới bán được cổ phiếu vừa mua (T+1,5)', trang: '31',
    nay: 'Vẫn như trong sách, chỉ khác là tên chính thức của nó là T+2. Cổ phiếu mua hôm nay sẽ về vào sáng ngày làm việc thứ hai sau đó, và bạn bán được từ phiên chiều hôm ấy.',
    so: 2, // số ngày làm việc
    nguon: 'VSDC, trang Bù trừ và Thanh toán', url: 'https://vsdc.vn/vi/sd/XAz40d2Q-9j569TvBgLQaQ',
    ngayNguon: null, xem: '23/12/2026', chac: 'cao',
    ghiChu: 'Trang VSDC xác nhận T+2 nhưng không ghi giờ. Mốc “về trước 13h” lấy từ báo năm 2022 nói về quy chế lúc đó. Quy chế này đã được thay năm 2023 và web chưa đọc được bản mới.',
  },
  'ban-trong-ngay': {
    chuDe: 'Mua rồi bán cổ phiếu ngay trong ngày',
    bai: [17, 18],
    sach: 'Cổ phiếu bị vướng quy định T+1,5, còn hợp đồng tương lai thì mua bán được ngay trong ngày', trang: '54',
    nay: 'Với cổ phiếu thì vẫn chưa làm được. Tháng 12/2026, lãnh đạo VSDC nói rằng giao dịch trong ngày và bán cổ phiếu đang chờ về mới chỉ ở mức cần xem xét. Còn hợp đồng tương lai thì bạn mua rồi bán ngay trong ngày được.',
    so: null,
    nguon: 'CafeF, dẫn lời Chủ tịch VSDC', url: 'https://cafef.vn/chu-tich-vsdc-nghien-cuu-giao-dich-chung-khoan-xuyen-trua-188261218132845388.chn',
    ngayNguon: '2026-12-18', xem: '23/12/2026', chac: 'cao',
    ghiChu: 'Thông tư 120/2020/TT-BTC (Điều 10) đã có khung cho việc này nhưng để Ủy ban Chứng khoán Nhà nước quyết định lúc triển khai. Báo tháng 6/2026 dẫn lời VSDC đoán khả năng cao là nửa cuối 2027 hoặc 2028.',
  },
  'ban-khong': {
    chuDe: 'Ở Việt Nam chưa short sell được cổ phiếu',
    bai: [5, 11, 12, 13, 14, 21, 25],
    sach: 'Mô tả chiến lược short sell những cổ phiếu đang giảm giá', trang: '37',
    nay: 'Ở Việt Nam bạn chưa short sell được cổ phiếu, chỉ bán được cổ phiếu đã có trong tài khoản. Quy định đã viết sẵn khung cho việc này nhưng chưa triển khai. Muốn kiếm lời khi giá giảm, bạn phải bán hợp đồng tương lai.',
    so: null,
    nguon: 'Văn bản hợp nhất Thông tư 120/2020/TT-BTC, Điều 7 và 11', url: 'https://hethongphapluat.com/van-ban-hop-nhat-44-vbhn-btc-dde8f2f2e3619556c294496cfd238420.html',
    ngayNguon: null, xem: '23/12/2026', chac: 'cao',
    ghiChu: 'Bản hợp nhất đọc được là của năm 2025. Kết luận chưa triển khai còn dựa vào phát biểu của Chủ tịch VSDC ngày 18/12/2026 (CafeF).',
  },

  // ---------- Bước giá, lô, biên độ ----------
  'buoc-gia-hose': {
    chuDe: 'Bước giá của cổ phiếu trên sàn HOSE',
    bai: [21, 42],
    sach: 'Ví dụ mua VIC quanh giá 60.000 đồng dùng bước giá 100 đồng', trang: '162',
    nay: 'Cổ phiếu dưới 10.000 đồng có bước giá 10 đồng, từ 10.000 đến 49.950 đồng thì bước giá là 50 đồng, và từ 50.000 đồng trở lên là 100 đồng. Ví dụ của sách vẫn đúng.',
    so: 100, // đồng, với giá từ 50.000 đồng
    nguon: 'Quy định giao dịch của HOSE (bản đăng lại trên Vietstock)', url: 'https://static2.vietstock.vn/vietstock/2025/4/29/20250429_20250429___hose___quy_dinh_giao_dich_dang_website_hose.pdf',
    ngayNguon: '2025-04-26', xem: '23/12/2026', chac: 'cao',
    ghiChu: 'Chứng chỉ quỹ ETF và chứng quyền luôn dùng bước giá 10 đồng. HNX và UPCoM dùng bước giá 100 đồng cho cổ phiếu.',
  },
  'lo-chan': {
    chuDe: 'Mỗi lệnh trên sàn HOSE được mua bán bao nhiêu cổ phiếu',
    bai: [8, 42, 54],
    sach: 'Thuật toán TWAP hay gặp ở các cổ phiếu lớn, mỗi 2 giây lại đặt một lệnh dưới 1.000 cổ phiếu', trang: '28',
    nay: 'Lệnh thường phải là bội số của 100 cổ phiếu và tối đa 500.000 cổ phiếu mỗi lệnh. Muốn mua bán từ 1 đến 99 cổ phiếu, bạn đặt riêng một lệnh lô lẻ.',
    so: 100, // cổ phiếu
    nguon: 'Quy định giao dịch của HOSE (bản đăng lại trên Vietstock)', url: 'https://static2.vietstock.vn/vietstock/2025/4/29/20250429_20250429___hose___quy_dinh_giao_dich_dang_website_hose.pdf',
    ngayNguon: '2025-04-26', xem: '23/12/2026', chac: 'cao', ghiChu: '',
  },
  'bien-do-hose': {
    chuDe: 'Cổ phiếu trên sàn HOSE được tăng giảm bao nhiêu một ngày',
    bai: [16, 27, 49],
    sach: 'Giá cổ phiếu trên HOSE tăng hoặc giảm tối đa 7% một ngày', trang: '194',
    nay: 'Vẫn là ±7% so với giá tham chiếu. Riêng ngày giao dịch đầu tiên, hoặc ngày trở lại sau khi bị ngừng ít nhất 25 phiên, thì biên độ là ±20%.',
    so: 0.07, // tỷ lệ so với giá tham chiếu
    nguon: 'Quy định giao dịch của HOSE (bản đăng lại trên Vietstock)', url: 'https://static2.vietstock.vn/vietstock/2025/4/29/20250429_20250429___hose___quy_dinh_giao_dich_dang_website_hose.pdf',
    ngayNguon: '2025-04-26', xem: '23/12/2026', chac: 'cao',
    ghiChu: 'Khi quy về bước giá, giá trần làm tròn xuống còn giá sàn làm tròn lên.',
  },
  'bien-do-hnx': {
    chuDe: 'Cổ phiếu trên sàn HNX được tăng giảm bao nhiêu một ngày',
    bai: [27],
    sach: 'Có nhắc giá trần, giá sàn khi lọc dữ liệu lỗi nhưng không ghi con số', trang: '94',
    nay: 'Biên độ là ±10% tới hết ngày 23/12/2026. Từ 28/12/2026, cổ phiếu HNX chuyển sang HOSE và theo mức ±7%. Khi lọc dữ liệu cũ của các mã này, bạn vẫn phải dùng ±10%.',
    so: 0.10, // tỷ lệ so với giá tham chiếu, chỉ dùng cho dữ liệu tới 23/12/2026
    nguon: 'Dân trí', url: 'https://dantri.com.vn/kinh-doanh/gan-300-co-phieu-hnx-sang-hose-tu-2812-nhung-thay-doi-nha-dau-tu-can-biet-20261211213749278.htm',
    ngayNguon: '2026-12-12', xem: '23/12/2026', chac: 'cao', ghiChu: '',
  },
  'bien-do-upcom': {
    chuDe: 'Cổ phiếu trên sàn UPCoM được tăng giảm bao nhiêu một ngày',
    bai: [27],
    sach: 'Có nhắc giá trần, giá sàn khi lọc dữ liệu lỗi nhưng không ghi con số', trang: '94',
    nay: 'Biên độ là ±15% so với giá tham chiếu.',
    so: 0.15, // tỷ lệ so với giá tham chiếu
    nguon: 'QuantVN, bài tổng hợp bước giá và biên độ', url: 'https://quantvn.com/blog/buoc-gia-bien-do-co-phieu-va-phai-sinh/',
    ngayNguon: '2026-12-20', xem: '23/12/2026', chac: 'vua',
    ghiChu: 'Nguồn là một trang tổng hợp dẫn lại công ty chứng khoán, web chưa đọc quy chế của UPCoM.',
  },
  'bien-do-phai-sinh': {
    chuDe: 'Hợp đồng VN30 được tăng giảm bao nhiêu một ngày',
    bai: [27, 61, 63, 64],
    sach: 'Không ghi con số, chỉ hướng dẫn đặt lệnh mua ở giá trần hoặc bán ở giá sàn ngay khi có tín hiệu', trang: '242',
    nay: 'Biên độ là ±7% so với giá tham chiếu. Giá tham chiếu ở đây là giá thanh toán cuối ngày của phiên trước.',
    so: 0.07, // tỷ lệ so với giá tham chiếu
    nguon: 'HNX, mẫu hợp đồng tương lai chỉ số VN30', url: 'https://hnx.vn/vi-vn/huong-dan/chi-tiet-thu-tuc-36-65.html',
    ngayNguon: null, xem: '23/12/2026', chac: 'cao', ghiChu: '',
  },
  'chuyen-san-hnx-hose': {
    chuDe: 'Cổ phiếu sàn HNX chuyển hết sang sàn HOSE',
    bai: [26, 27, 40],
    sach: 'Dữ liệu khác nhau tùy sàn: HNX và UPCoM cho xem 10 mức giá chờ mỗi bên, HOSE chỉ 3 mức', trang: '88',
    nay: 'Ngày 23/12/2026 là phiên cuối cùng của cổ phiếu trên HNX. Các mã này nghỉ hai phiên 24 và 25/12, rồi giao dịch trên HOSE từ 28/12/2026. HNX giữ lại phái sinh, trái phiếu và UPCoM.',
    so: null,
    nguon: 'Thời báo Tài chính Việt Nam, về Quyết định 122/QĐ-SGDCKVN', url: 'https://thoibaotaichinhvietnam.vn/chuyen-niem-yet-co-phieu-tu-hnx-sang-hose-hoan-tat-giao-dich-tai-hnx-vao-ngay-23-12-2026-208886.html',
    ngayNguon: '2026-12-22', xem: '23/12/2026', chac: 'cao',
    ghiChu: 'Thông tin về phần HNX giữ lại lấy từ CafeF ngày 07/10/2026. Lúc tra thì chưa tới ngày 28/12, nên cần kiểm tra lại xem việc chuyển sàn có diễn ra đúng lịch không.',
  },

  // ---------- Giờ giao dịch và loại lệnh ----------
  'gio-giao-dich-hose': {
    chuDe: 'Giờ giao dịch cổ phiếu trên sàn HOSE',
    bai: [2, 28, 48, 59],
    sach: 'Biểu đồ trong ngày chạy từ 09:00 đến 14:30, nghỉ trưa từ 11:30 đến 13:00', trang: '232',
    nay: 'Từ 9:00 đến 9:15, sàn gom lệnh rồi khớp một lượt ở cùng một giá, gọi là đợt ATO. Từ 9:15 đến 11:30 và từ 13:00 đến 14:30 là khớp liên tục, tổng cộng 225 phút. Từ 14:30 đến 14:45, sàn lại gom lệnh để ra giá đóng cửa, gọi là đợt ATC.',
    so: 225, // phút khớp liên tục; tính cả hai đợt gom lệnh là 255 phút
    nguon: 'Quy định giao dịch của HOSE (bản đăng lại trên Vietstock)', url: 'https://static2.vietstock.vn/vietstock/2025/4/29/20250429_20250429___hose___quy_dinh_giao_dich_dang_website_hose.pdf',
    ngayNguon: '2025-04-26', xem: '23/12/2026', chac: 'cao',
    ghiChu: 'Giao dịch thỏa thuận kéo dài tới 15:00. Giao dịch xuyên trưa mới đang được nghiên cứu (CafeF, 18/12/2026). Bảng giờ của DSC tháng 9/2026 vẫn giữ các khung này.',
  },
  'gio-giao-dich-phai-sinh': {
    chuDe: 'Giờ giao dịch hợp đồng VN30',
    bai: [2, 28, 34, 39, 48, 59, 63],
    sach: 'Code mẫu chỉ nhận giờ bắt đầu trong khoảng 09:00:00 đến 14:30:00', trang: '248',
    nay: 'Hợp đồng VN30 bắt đầu sớm hơn cổ phiếu 15 phút. Từ 8:45 đến 9:00 là đợt ATO, từ 9:00 đến 11:30 và 13:00 đến 14:30 là khớp liên tục, từ 14:30 đến 14:45 là đợt ATC. Phần khớp liên tục dài 240 phút.',
    so: 240, // phút khớp liên tục; tính cả ATO và ATC là 270 phút
    nguon: 'VPBankS, quy định hợp đồng tương lai VN30', url: 'https://hdsd.vpbanks.com.vn/phai-sinh/quy-dinh-giao-dich-phai-sinh/quy-dinh-ve-hdtl-chi-so-vn30',
    ngayNguon: null, xem: '23/12/2026', chac: 'cao',
    ghiChu: 'Trang của HNX xác nhận phái sinh bắt đầu trước cổ phiếu 15 phút và kết thúc cùng lúc. DNSE và Shinhan ghi cùng khung giờ này.',
  },
  'loai-lenh-co-so': {
    chuDe: 'Các loại lệnh mua bán cổ phiếu trên sàn HOSE',
    bai: [8, 9, 42, 54],
    sach: 'Khuyên dùng các thuật toán như VWAP, TWAP thay cho market order để bớt slippage', trang: '30',
    nay: 'Lệnh LO ghi một mức giá cụ thể, còn ATO và ATC chỉ dùng trong đợt gom lệnh đầu phiên và cuối phiên. Market order cũ (MP) đã đổi thành MTL: lệnh khớp được bao nhiêu thì khớp, phần còn lại chuyển thành LO.',
    so: null,
    nguon: 'DNSE, hỏi đáp hệ thống KRX cho cổ phiếu', url: 'https://hdsd.dnse.com.vn/master/nhung-thay-doi-quan-trong-cua-he-thong-krx/faq-krx-thi-truong-co-so',
    ngayNguon: null, xem: '23/12/2026', chac: 'cao',
    ghiChu: 'Từ khi có KRX, lệnh ATO và ATC không còn được xếp trước những lệnh LO mua giá trần hoặc bán giá sàn đã vào order book sớm hơn.',
  },
  'loai-lenh-phai-sinh': {
    chuDe: 'Các loại lệnh mua bán hợp đồng VN30',
    bai: [34, 61, 63],
    sach: 'Đặt lệnh LO mua ở giá trần hoặc bán ở giá sàn ngay khi có tín hiệu', trang: '242',
    nay: 'Có LO, ATO, ATC và ba loại market order: MTL (phần chưa khớp chuyển thành LO), MOK (không khớp đủ thì hủy hết) và MAK (khớp được bao nhiêu thì khớp, phần còn lại hủy). Trong đợt ATO và ATC, bạn không sửa hay hủy lệnh được.',
    so: null,
    nguon: 'Shinhan Securities, quy định giao dịch phái sinh', url: 'https://shinhansec.com.vn/uploads/notification/5__Quy_dinh_giao_dich_chung_khoan_phai_sinh_VI.pdf',
    ngayNguon: null, xem: '23/12/2026', chac: 'cao',
    ghiChu: 'Lệnh ATO và ATC được ưu tiên trước lệnh LO, trừ những lệnh LO mua giá trần hoặc bán giá sàn đã đặt trước đó.',
  },
  'lenh-atc-som': {
    chuDe: 'Lệnh ATC gửi trước 14:30 có được nhận không',
    bai: [63],
    sach: 'Code mẫu gửi lệnh ATC từ 14:29:50', trang: '254',
    nay: 'Chưa tìm được nguồn đáng tin. Các công ty chứng khoán đều ghi lệnh ATC thuộc đợt 14:30 đến 14:45, nhưng không nơi nào nói lệnh gửi sớm 10 giây sẽ được nhận hay bị từ chối. Bạn phải thử bằng tài khoản nhỏ hoặc hỏi công ty chứng khoán.',
    so: null,
    nguon: 'Shinhan Securities, quy định giao dịch phái sinh', url: 'https://shinhansec.com.vn/uploads/notification/5__Quy_dinh_giao_dich_chung_khoan_phai_sinh_VI.pdf',
    ngayNguon: null, xem: '23/12/2026', chac: 'thap',
    ghiChu: 'Nguồn này chỉ xác nhận khung giờ 14:30 đến 14:45, không trả lời được câu hỏi chính.',
  },
  'do-sau-so-lenh': {
    chuDe: 'Bảng giá cho xem mấy mức giá của order book',
    bai: [26, 36],
    sach: 'HOSE cho xem 3 mức bid và ask, HNX và UPCoM cho xem 10 mức', trang: '88',
    nay: 'Chưa tìm được nguồn đáng tin. Tài liệu về hệ thống KRX chỉ nói rằng trong đợt ATO và ATC, bảng giá hiện 3 mức giá tốt nhất. Còn lúc khớp liên tục thì chưa thấy nơi nào nói rõ.',
    so: null,
    nguon: 'Shinhan Securities, so sánh hệ thống cũ và KRX', url: 'https://shinhansec.com.vn/uploads/notification/SSV_-_THE_DIFFERENCES_BETWEEN_THE_CURRENT_SYSTEM_AND_THE_KRX_SYSTEM__VN___28042025.pdf',
    ngayNguon: '2025-04-28', xem: '23/12/2026', chac: 'thap', ghiChu: 'Cần xem tài liệu kỹ thuật về dữ liệu của sở, hoặc của công ty chứng khoán bạn đang dùng.',
  },

  // ---------- Hợp đồng tương lai ----------
  'he-so-nhan-vn30': {
    chuDe: 'Một điểm VN30 đáng bao nhiêu tiền',
    bai: [13, 39, 48, 58, 64],
    sach: 'Ví dụ trong sách ngầm tính mỗi điểm của hợp đồng VN30 đáng 100.000 đồng', trang: '41',
    nay: 'Đúng là 100.000 đồng một điểm. Hợp đồng VN100 ra sau này cũng dùng hệ số đó.',
    so: 100000, // đồng mỗi điểm chỉ số, một hợp đồng
    nguon: 'HNX, mẫu hợp đồng tương lai chỉ số VN30', url: 'https://hnx.vn/vi-vn/huong-dan/chi-tiet-thu-tuc-36-65.html',
    ngayNguon: null, xem: '23/12/2026', chac: 'cao', ghiChu: '',
  },
  'buoc-gia-phai-sinh': {
    chuDe: 'Bước giá của hợp đồng VN30',
    bai: [32, 39, 64],
    sach: 'Dùng ngưỡng chênh 0,3 điểm giữa giá khớp thật và giá giả định, không ghi bước giá là bao nhiêu', trang: '148',
    nay: 'Bước giá là 0,1 điểm, tức 10.000 đồng cho một hợp đồng. Như vậy ngưỡng 0,3 điểm của sách bằng 3 bước giá.',
    so: 0.1, // điểm chỉ số
    nguon: 'HNX, mẫu hợp đồng tương lai chỉ số VN30', url: 'https://hnx.vn/vi-vn/huong-dan/chi-tiet-thu-tuc-36-65.html',
    ngayNguon: null, xem: '23/12/2026', chac: 'cao', ghiChu: '',
  },
  'ky-quy-vn30': {
    chuDe: 'Tỷ lệ margin ban đầu của hợp đồng VN30',
    bai: [12, 13, 38, 45, 47, 60],
    sach: 'Ví dụ giả định margin bằng 20% giá trị hợp đồng', trang: '41',
    nay: 'VSDC, đơn vị bù trừ của thị trường, yêu cầu 17% theo thông báo mới nhất, có hiệu lực từ 18/12/2026. Nếu chỉ tính theo mức này thì leverage cao nhất khoảng 5,9 lần, nhưng công ty chứng khoán thường đòi margin cao hơn.',
    so: 0.17, // tỷ lệ trên giá trị hợp đồng
    nguon: 'VSDC, thông báo tỷ lệ margin hiệu lực 18/12/2026', url: 'https://vsdc.vn/vi/ad/204054',
    ngayNguon: '2026-12-16', xem: '23/12/2026', chac: 'cao',
    ghiChu: 'Con số nằm trong phụ lục Excel đính kèm thông báo. VSDC ra thông báo mới gần như mỗi tháng, nên hãy xem lại trước khi dùng.',
  },
  'ky-quy-cong-ty': {
    chuDe: 'Công ty chứng khoán đòi margin bao nhiêu cho hợp đồng VN30',
    bai: [13, 38, 45, 47, 60],
    sach: 'Leverage mặc định trên thị trường phái sinh là 5 lần', trang: '177',
    nay: 'Mỗi công ty đặt một mức. Ví dụ DNSE đòi 18,48%, cao hơn mức 17% của VSDC, nên leverage cao nhất chỉ còn khoảng 5,4 lần.',
    so: 0.1848, // tỷ lệ trên giá trị hợp đồng (DNSE)
    nguon: 'Hướng dẫn phái sinh của DNSE', url: 'https://hdsd.dnse.com.vn/san-pham-dich-vu/sp-giao-dich-chung-khoan-phai-sinh/faq-phai-sinh',
    ngayNguon: null, xem: '23/12/2026', chac: 'vua',
    ghiChu: 'Mức này nằm trong ví dụ tính tiền của DNSE, trang không ghi ngày. Mỗi công ty một mức và có thể đổi bất kỳ lúc nào.',
  },
  'tien-mo-mot-hop-dong': {
    chuDe: 'Số tiền cần để mở một hợp đồng VN30',
    bai: [12, 13, 45, 60],
    sach: 'Khuyên chỉ nộp vừa đủ tiền mở một hợp đồng khi chạy thử, không ghi số tiền', trang: '239',
    nay: 'Hợp đồng tháng 1/2027 đóng cửa ngày 22/12/2026 ở 1.705 điểm, tức trị giá 170,5 triệu đồng. Margin 17% là khoảng 29 triệu đồng, còn ở DNSE là khoảng 31,5 triệu đồng.',
    so: 28985000, // đồng = 1.705 × 100.000 × 0,17
    nguon: 'Thời báo Tài chính Việt Nam, phiên phái sinh 22/12/2026', url: 'https://thoibaotaichinhvietnam.vn/chung-khoan-phai-sinh-ngay-22-12-chenh-lech-am-mo-rong-du-thi-truong-co-so-phuc-hoi-208869.html',
    ngayNguon: '2026-12-22', xem: '23/12/2026', chac: 'cao',
    ghiChu: 'Nguồn cho mức điểm, còn số tiền là web tự tính. Nếu chỉ nộp vừa đủ margin thì lỗ nhỏ cũng bị margin call, nên hãy hỏi công ty chứng khoán mức tối thiểu trước khi mở vị thế.',
  },
  'gioi-han-vi-the': {
    chuDe: 'Số hợp đồng VN30 được giữ tối đa',
    bai: [46],
    sach: 'Chỉ nói về việc bù trừ long với short trong cùng một tài khoản, không ghi mức tối đa', trang: '181',
    nay: 'Cá nhân được giữ tối đa 5.000 hợp đồng, tổ chức 10.000, còn nhà đầu tư chứng khoán chuyên nghiệp 20.000. Mỗi lệnh tối đa 500 hợp đồng.',
    so: 5000, // hợp đồng, nhà đầu tư cá nhân
    nguon: 'MBS, quy định giao dịch hợp đồng VN30', url: 'https://mbs.com.vn/files/uploads/2025/05/1.-Quy-dinh-giao-dich-hdtl-csvn30.pdf',
    ngayNguon: null, xem: '23/12/2026', chac: 'vua',
    ghiChu: 'Tài liệu tháng 5/2025, không rõ ngày. SHS ghi giống vậy, còn BSC ghi cá nhân được giữ 20.000. VSDC là nơi quyết định mức này nhưng chưa tìm được thông báo năm 2026.',
  },
  'hop-dong-moi-vn100': {
    chuDe: 'Việt Nam đang có những hợp đồng tương lai nào',
    bai: [57],
    sach: 'Nói tới phái sinh ở Việt Nam là chỉ nói hợp đồng tương lai VN30', trang: '31',
    nay: 'VN30 vẫn có bốn kỳ hạn. Thị trường đã có thêm hợp đồng trên chỉ số VN100 và hợp đồng trái phiếu chính phủ, nhưng VN100 rất ít người giao dịch: tháng 11/2026 chỉ có 105 hợp đồng mỗi phiên, còn VN30 là 215.369.',
    so: 105, // hợp đồng VN100 mỗi phiên, bình quân tháng 11/2026
    nguon: 'Thời báo Tài chính Việt Nam', url: 'https://thoibaotaichinhvietnam.vn/giao-dich-hop-dong-tuong-lai-vn30-tang-hon-9-trong-thang-11-208100.html',
    ngayNguon: '2026-12-07', xem: '23/12/2026', chac: 'cao',
    ghiChu: 'Theo kết quả tìm kiếm trên báo chí, VN100 bắt đầu giao dịch ngày 10/10/2025. Web chưa mở trang gốc để xác nhận.',
  },
  'ma-hop-dong': {
    chuDe: 'Mã của hợp đồng tương lai VN30',
    bai: [34, 57, 61],
    sach: 'Dùng mã VN30F1M cho hợp đồng tháng gần nhất', trang: '242',
    nay: 'Mã chính thức đã đổi kiểu, ví dụ hợp đồng VN30 tháng 1/2027 có mã 41I1H1000. Nhiều công ty chứng khoán vẫn dùng VN30F1M làm tên gọi tắt, nên khi gọi API bạn phải xem công ty của mình nhận mã nào.',
    so: null,
    nguon: 'VSDC, phụ lục thông báo tỷ lệ margin', url: 'https://vsdc.vn/vi/ad/204054',
    ngayNguon: '2026-12-16', xem: '23/12/2026', chac: 'cao',
    ghiChu: 'Mã nằm trong phụ lục Excel. Riêng mã của kỳ hạn tháng 3 và tháng 6/2027 trong phụ lục này trông không theo đúng quy luật, nên hãy lấy mã từ HNX hoặc công ty chứng khoán.',
  },

  // ---------- Quy mô thị trường ----------
  'so-tai-khoan': {
    chuDe: 'Số tài khoản chứng khoán ở Việt Nam',
    bai: [55],
    sach: '4,93 triệu tài khoản tính tới 11/08/2022', trang: '218',
    nay: '14.666.355 tài khoản tính tới 30/11/2026, gần gấp ba lần. Một người có thể mở nhiều tài khoản nên số người thật ít hơn.',
    so: 14666355, // tài khoản
    nguon: 'Thời báo Tài chính Việt Nam, dẫn số liệu VSDC', url: 'https://thoibaotaichinhvietnam.vn/thi-truong-chung-khoan-co-hon-14-66-trieu-tai-khoan-giao-dich-208011.html',
    ngayNguon: '2026-12-04', xem: '23/12/2026', chac: 'cao', ghiChu: 'Chưa tìm được số tài khoản có giao dịch thật sự.',
  },
  'thanh-khoan-hose': {
    chuDe: 'Giá trị mua bán cổ phiếu mỗi phiên trên HOSE',
    bai: [59],
    sach: 'Lấy hai bảng ngưỡng khối ngoại chia cho nhau thì ra khoảng 25.000 tỷ đồng mỗi phiên, nhưng sách không ghi đó là số gì', trang: '233',
    nay: 'Tháng 11/2026, HOSE giao dịch bình quân hơn 15.054 tỷ đồng mỗi phiên. Con số này lên xuống mạnh giữa các tháng, nên hãy tính lại ngưỡng theo tháng gần nhất.',
    so: 15054, // tỷ đồng mỗi phiên, HOSE, bình quân tháng 11/2026
    nguon: 'Báo Đấu thầu, số liệu HOSE', url: 'https://baodauthau.vn/hose-nha-dau-tu-nuoc-ngoai-ban-rong-hon-10267-ty-dong-trong-thang-11-post214662.html',
    ngayNguon: '2026-12-04', xem: '23/12/2026', chac: 'cao',
    ghiChu: 'Mức 25.000 tỷ là web suy ra từ hai bảng, sách không ghi. Trong cùng tháng, HNX có thêm khoảng 748 tỷ và UPCoM khoảng 512 tỷ mỗi phiên. Chưa tìm được bình quân cả năm 2026.',
  },
  'khoi-luong-vn30f': {
    chuDe: 'Số hợp đồng VN30 mua bán mỗi phiên',
    bai: [27, 32],
    sach: 'Trung bình khoảng 200.000 hợp đồng mỗi ngày', trang: '94',
    nay: 'Vẫn vào cỡ đó: tháng 11/2026 có 215.369 hợp đồng mỗi phiên, còn tính cả 11 tháng đầu năm là 227.663 hợp đồng mỗi phiên.',
    so: 227663, // hợp đồng mỗi phiên, bình quân 11 tháng 2026
    nguon: 'Thời báo Tài chính Việt Nam', url: 'https://thoibaotaichinhvietnam.vn/giao-dich-hop-dong-tuong-lai-vn30-tang-hon-9-trong-thang-11-208100.html',
    ngayNguon: '2026-12-07', xem: '23/12/2026', chac: 'cao', ghiChu: '',
  },
  'ty-trong-khoi-ngoai': {
    chuDe: 'Khối ngoại chiếm bao nhiêu phần trăm giao dịch',
    bai: [58, 59],
    sach: 'Có chỗ viết khối ngoại chiếm tỷ trọng đáng kể, có chỗ lại viết tỷ trọng nhỏ, và không ghi con số', trang: '227',
    nay: '12,46% giá trị giao dịch trên HOSE trong tháng 11/2026, tính cả mua lẫn bán. Tháng đó họ bán ròng hơn 10.267 tỷ đồng. Với phái sinh, họ chỉ chiếm 3,45% khối lượng.',
    so: 0.1246, // tỷ lệ trên tổng giá trị giao dịch HOSE, tháng 11/2026
    nguon: 'Sài Gòn Giải Phóng', url: 'https://www.sggp.org.vn/khoi-ngoai-ban-rong-hon-125500-ty-dong-can-be-do-von-noi-post885262.html',
    ngayNguon: '2026-12-05', xem: '23/12/2026', chac: 'cao',
    ghiChu: 'Số 3,45% của phái sinh lấy từ Thời báo Tài chính Việt Nam ngày 07/12/2026.',
  },
  'phan-loai-ftse': {
    chuDe: 'FTSE Russell xếp Việt Nam là thị trường cận biên hay mới nổi',
    bai: [58],
    sach: 'Nói thị trường còn nhiều rào cản với nhà đầu tư quốc tế, nhưng không nhắc tới chuyện xếp hạng thị trường', trang: '227',
    nay: 'FTSE Russell đã nâng Việt Nam từ thị trường cận biên lên thị trường mới nổi thứ cấp từ 21/09/2026. Cổ phiếu Việt Nam được đưa dần vào bộ chỉ số: đợt đầu 10%, ba đợt sau vào tháng 3, 6 và 9/2027.',
    so: null,
    nguon: 'FTSE Russell, bản cập nhật phân loại quốc gia', url: 'https://www.lseg.com/content/dam/ftse-russell/en_us/documents/country-classification/ftse-country-classification-update-latest.pdf',
    ngayNguon: '2026-10-06', xem: '23/12/2026', chac: 'cao', ghiChu: '',
  },
  'phan-loai-msci': {
    chuDe: 'MSCI xếp Việt Nam là thị trường cận biên hay mới nổi',
    bai: [58],
    sach: 'Nói thị trường còn nhiều rào cản với nhà đầu tư quốc tế, nhưng không nhắc tới chuyện xếp hạng thị trường', trang: '227',
    nay: 'MSCI vẫn xếp Việt Nam vào nhóm thị trường cận biên. Ở kỳ xét tháng 6/2026, Việt Nam cũng chưa vào danh sách theo dõi nâng hạng.',
    so: null,
    nguon: 'VnExpress', url: 'https://vnexpress.net/viet-nam-khong-vao-danh-sach-theo-doi-nang-hang-cua-msci-5089220.html',
    ngayNguon: '2026-06-24', xem: '23/12/2026', chac: 'cao', ghiChu: '',
  },

  // ---------- Luật ----------
  'quy-dinh-thuat-toan': {
    chuDe: 'Luật có quy định riêng cho giao dịch thuật toán không',
    bai: [1, 40],
    sach: 'Luật và chính sách có thể đổi rất nhanh, và khi đó bạn phải chỉnh lại hệ thống', trang: '154',
    nay: 'Chưa tìm thấy văn bản nào quy định riêng cho giao dịch thuật toán của nhà đầu tư. Tháng 10/2026, khi xem xét việc sửa Luật Chứng khoán, một ủy ban của Quốc hội mới đề nghị kiểm soát loại giao dịch này và bảo đảm con người can thiệp được.',
    so: null,
    nguon: 'CafeF, về thẩm tra Luật Chứng khoán sửa đổi', url: 'https://cafef.vn/bo-sung-quy-dinh-giao-dich-dien-tu-vao-luat-chung-khoan-188261017215710469.chn',
    ngayNguon: '2026-10-18', xem: '23/12/2026', chac: 'vua',
    ghiChu: 'Không tìm thấy chưa chắc đã là không có. Công ty chứng khoán có thể đặt giới hạn riêng trong điều khoản dùng API, nên hãy đọc kỹ trước khi chạy.',
  },
  'du-thao-api': {
    chuDe: 'Quy định của Nhà nước về nối API với công ty chứng khoán',
    bai: [4, 40, 62],
    sach: 'Luật và chính sách có thể đổi rất nhanh, và khi đó bạn phải chỉnh lại hệ thống', trang: '154',
    nay: 'Mới chỉ là dự thảo. Bộ Tài chính lấy ý kiến từ tháng 5/2026 cho một thông tư về giao dịch điện tử, trong đó có nguyên tắc mở API và trách nhiệm của bên cung cấp. Chưa thấy tin thông tư này đã ban hành.',
    so: null,
    nguon: 'Thời báo Tài chính Việt Nam', url: 'https://thoibaotaichinhvietnam.vn/sua-quy-dinh-giao-dich-dien-tu-chung-khoan-de-bat-nhip-chuyen-doi-so-197542.html',
    ngayNguon: '2026-05-18', xem: '23/12/2026', chac: 'vua',
    ghiChu: 'Dự thảo này sẽ thay Thông tư 134/2017/TT-BTC. Chưa có nguồn nào cho biết dự thảo đi tới đâu vào tháng 12/2026.',
  },
  'luat-chung-khoan-2026': {
    chuDe: 'Luật Chứng khoán sửa đổi năm 2026',
    bai: [40],
    sach: 'Luật và chính sách có thể đổi rất nhanh, và khi đó bạn phải chỉnh lại hệ thống', trang: '154',
    nay: 'Quốc hội đã thông qua luật sửa đổi ngày 13/11/2026, nhưng tới 01/03/2027 luật mới có hiệu lực. Luật giao Bộ Tài chính quy định về giao dịch điện tử và cho phép thử nghiệm có kiểm soát với công nghệ mới.',
    so: null,
    nguon: 'Luật Nguyễn, đăng nội dung Luật 26/2026/QH16', url: 'https://luatnguyen.vn/van-ban-phap-luat/luat-sua-doi-bo-sung-mot-so-dieu-cua-luat-chung-khoan-co-hieu-luc-tu-01-3-2027-4452.html',
    ngayNguon: null, xem: '23/12/2026', chac: 'cao',
    ghiChu: 'Ngày thông qua và ngày hiệu lực khớp với Cổng Thông tin điện tử Chính phủ. Bản đọc được có vẻ là dự thảo trình Quốc hội thông qua, web chưa đối chiếu với bản đăng Công báo.',
  },
  'giay-phep-tu-van': {
    chuDe: 'Ai được phép bán dịch vụ tư vấn chứng khoán',
    bai: [52],
    sach: 'Kẻ lừa đảo kéo người ta vào nhóm kín trên Zalo, Telegram để thu phí dịch vụ', trang: '206',
    nay: 'Chỉ công ty chứng khoán và công ty quản lý quỹ đã được cấp phép mới được bán dịch vụ tư vấn mua bán chứng khoán. Chưa có giấy phép mà làm việc này là bị cấm. Ủy ban Chứng khoán Nhà nước đã phạt một công ty vì đăng khuyến nghị mua, bán trên website.',
    so: null,
    nguon: 'Tạp chí Kinh tế - Tài chính, dẫn Ủy ban Chứng khoán Nhà nước', url: 'https://tapchikinhtetaichinh.vn/canh-bao-tinh-trang-tu-van-chung-khoan-chui-tren-khong-gian-mang-154027.html',
    ngayNguon: '2026-04-18', xem: '23/12/2026', chac: 'cao',
    ghiChu: 'Căn cứ là khoản 4 Điều 12 Luật Chứng khoán 2019. Nghị định 155/2020 đòi vốn tối thiểu 10 tỷ đồng cho riêng nghiệp vụ tư vấn, web chưa kiểm tra mức này về sau có bị sửa không.',
  },
  'quan-ly-tien-ho': {
    chuDe: 'Giao tiền cho người khác giao dịch hộ',
    bai: [52],
    sach: 'Có kẻ lừa đảo mời ủy quyền đầu tư toàn phần, và người đã ủy quyền có thể không bao giờ lấy lại được tiền', trang: '206',
    nay: 'Theo Luật Chứng khoán, quản lý danh mục đầu tư cho khách là nghiệp vụ của công ty quản lý quỹ được cấp phép. Nếu có ai nhận tiền để giao dịch hộ, trước hết bạn hãy hỏi giấy phép đó.',
    so: null,
    nguon: 'Luật Chứng khoán 2019, Điều 73', url: 'https://hethongphapluat.com/luat-chung-khoan-2019/chuong-6/muc-1',
    ngayNguon: null, xem: '23/12/2026', chac: 'vua',
    ghiChu: 'Đọc bản luật năm 2019 trên một trang tổng hợp. Web chưa kiểm tra các lần sửa sau có đổi Điều 73 hay không.',
  },
};
