// Mọi chữ của desk: giả thuyết, cách đặt lệnh, tiêu chí từng bước và các quyết định. Bản tiếng Anh ở chu.en.js, cùng khóa.
export const GT = {
  'quan-tinh': { ten: 'Price momentum',
    y: 'Giá đã lệch hẳn về một phía thì thường đi tiếp về phía đó.',
    luat: 'Nếu giá hôm qua cao hơn trung bình N phiên quá ngưỡng thì mua, thấp hơn quá ngưỡng thì bán. Cuối phiên đóng hết vị thế.',
    so: ['N, số phiên để tính trung bình', 'ngưỡng lệch để vào lệnh'], hopVoi: 'có xu hướng', ky: 'đi ngang' },
  'hoi-quy': { ten: 'Mean reversion',
    y: 'Giá đi xa khỏi mức trung bình thì thường quay về.',
    luat: 'Nếu giá hôm qua thấp hơn trung bình N phiên quá ngưỡng thì mua, cao hơn quá ngưỡng thì bán. Cuối phiên đóng hết vị thế.',
    so: ['N, số phiên để tính trung bình', 'ngưỡng lệch để vào lệnh'], hopVoi: 'đi ngang', ky: 'có xu hướng' },
  luoi: { ten: 'Grid',
    y: 'Giá dao động quanh một mức, nên cứ xuống một bậc thì mua thêm, lên một bậc thì bán bớt.',
    luat: 'Lấy trung bình N phiên làm tâm. Giá xuống mỗi bậc thì mua thêm một phần ba vốn, lên mỗi bậc thì bán bớt một phần ba. Giữ vị thế qua đêm và không đặt stop-loss.',
    so: ['N, số phiên để tính tâm grid', 'khoảng cách mỗi bậc'], hopVoi: 'đi ngang', ky: 'có xu hướng' },
};

export const DAT = {
  'mot-lan': { ten: 'Đặt một lần hết khối lượng', y: 'Nhanh, nhưng lệnh ăn sâu vào order book nên khớp ở giá xấu hơn.' },
  chia: { ten: 'Chia nhỏ rồi rải đều', y: 'Khớp gần giá trung bình hơn, đổi lại mất nhiều thời gian hơn.' },
  cho: { ten: 'Chỉ đặt limit order ở giá tốt', y: 'Được giá đẹp, nhưng khoảng một phần tư tín hiệu sẽ không khớp.' },
};

export const TIEU_CHI = {
  4: 'có lãi sau chi phí, và có ít nhất 300 lệnh',
  5: '[[sharpe|Sharpe ratio]] không thấp hơn bước 4',
  6: 'lãi mỗi năm còn ít nhất một nửa mức của bước 5',
  7: 'drawdown chưa vượt ngưỡng dừng bạn đã chốt',
  8: 'chưa chạm ngưỡng dừng, và chi phí thật không cao hơn mức giả định quá 0,3 điểm',
};
export const TEN_BUOC = { 4: 'backtest in-sample', 5: 'optimization', 6: 'backtest out-of-sample', 7: 'paper trading', 8: 'chạy tài khoản nhỏ', 9: 'giao dịch thật' };

// Tên ngắn của các quyết định làm đổi kết quả, dùng trong lịch sử các lần thử.
export const NGAN = { giaThuyet: 'giả thuyết', loi: 'lỗi dữ liệu', doTre: 'latency', cachDat: 'cách đặt lệnh', phi: 'chi phí giả định', chinh: 'cách tối ưu', boiDung: 'ngưỡng dừng', leverage: 'leverage' };
// Bước 7 lỗ mà chưa chạm ngưỡng dừng.
export const CHUA_RO = 'Chưa đủ để kết luận';

// ten: tên trong hồ sơ. khac: tên cho phương án ngoài danh sách. hoi: câu hỏi khi ghi. o: từng phương án [tên, lời giải thích].
export const QD = {
  mucTuDong: { ten: 'Mức tự động', hoi: 'Desk của bạn tự động tới mức nào?', o: {
    het: ['Hệ thống tự đặt lệnh hoàn toàn', 'Kết quả đo được đúng là kết quả của thuật toán.'],
    duyet: ['Hệ thống đề xuất, người duyệt', 'Bạn phải ghi riêng tín hiệu của thuật toán và quyết định của người, nếu không thì không đánh giá được thuật toán.'] } },
  chotVong: { ten: 'Giới hạn chống lặp lệnh', hoi: 'Hệ thống tự khóa khi gửi quá bao nhiêu lệnh mỗi phút?', o: {
    5: ['5 lệnh mỗi phút', 'Chặn được sớm, nhưng có thể khóa nhầm khi thị trường sôi động.'],
    20: ['20 lệnh mỗi phút', 'Ít khóa nhầm hơn, đổi lại nếu bị lặp lệnh thì lỗi chạy lâu hơn trước khi bị chặn.'] } },
  chotLo: { ten: 'Mức lỗ tối đa trong ngày', hoi: 'Lỗ tới mức nào trong một ngày thì hệ thống tự khóa?', o: {
    0.02: ['2% vốn', 'Khá chặt, một ngày xấu bình thường cũng có thể bị khóa.'],
    0.03: ['3% vốn', 'Mức vừa phải.'],
    0.05: ['5% vốn', 'Khá rộng, ít khi khóa nhầm, nhưng gặp lỗi thật thì bạn mất nhiều hơn rồi mới bị khóa.'] } },
  cachDat: { ten: 'Cách đặt lệnh', hoi: 'Khi có tín hiệu, desk của bạn đặt lệnh thế nào?', o: Object.fromEntries(Object.entries(DAT).map(([k, x]) => [k, [x.ten, x.y]])) },
  boNeu: { ten: 'Tôi sẽ bỏ ý tưởng này nếu', hoi: 'Viết ra trước: điều gì xảy ra thì bạn sẽ bỏ ý tưởng này?', o: {
    phi: ['Trừ đủ phí và slippage thì hết lãi', 'Kiểm tra được ngay ở bước 4.'],
    'ngoai-mau': ['Chạy out-of-sample thì mất hơn nửa lãi mỗi năm', 'Kiểm tra được ở bước 6.'],
    sut: ['Drawdown vượt 1,5 lần mức đã thấy khi backtest', 'Kiểm tra được từ bước 7 trở đi.'] } },
  giaThuyet: { ten: 'Giả thuyết', hoi: 'Chọn giả thuyết sẽ theo bạn qua cả chín bước', o: {
    'quan-tinh': [GT['quan-tinh'].ten, `${GT['quan-tinh'].y} Yếu khi thị trường đi ngang.`],
    'hoi-quy': [GT['hoi-quy'].ten, `${GT['hoi-quy'].y} Yếu khi có xu hướng kéo dài.`],
    luoi: [GT.luoi.ten, 'Giá xuống một bậc thì mua thêm, lên một bậc thì bán bớt. Yếu khi giá đi mãi một chiều.'] } },
  aiTra: { ten: 'Lãi đến từ ai', hoi: 'Ai đang ở phía bên kia lệnh của bạn, và vì sao họ chịu thiệt?', o: {
    cham: ['Người phản ứng chậm với tin mới', 'Hợp với price momentum: tin ngấm dần nên giá còn đi thêm một đoạn.'],
    'qua-da': ['Người hoảng loạn hoặc hưng phấn quá mức', 'Hợp với mean reversion và grid: họ đẩy giá đi quá xa rồi giá quay lại.'],
    'chua-biet': ['Tôi chưa trả lời được', 'Cứ ghi thật như vậy cũng được. Khi nào trả lời được, bạn đổi lại sau.'] } },
  loi: { ten: 'Lỗi dữ liệu còn sót', hien: (v) => (v ? `${v} lỗi chưa bắt được` : 'không còn lỗi nào') },
  duPhong: { ten: 'Nguồn dữ liệu dự phòng', hoi: 'Nếu nguồn dữ liệu chính bị đứt giữa phiên thì sao?', o: {
    co: ['Tự chuyển sang nguồn thứ hai', 'Tốn tiền hơn, nhưng giữa phiên bạn vẫn có giá để xem.'],
    dung: ['Ngừng vào lệnh mới, giữ nguyên vị thế', 'Ít tốn kém hơn, đổi lại sẽ có lúc bạn bỏ lỡ tín hiệu.'] } },
  doTre: { ten: 'Latency của dữ liệu', hoi: 'Desk của bạn nhận giá trễ bao lâu?', o: {
    0.5: ['Nửa giây', 'Nguồn nhanh nhưng đắt hơn, và máy chủ cần đặt gần sàn.'],
    2: ['2 giây', 'Mức thường gặp.'],
    5: ['5 giây', 'Nguồn miễn phí, hay bị chậm khi thị trường đông.'] } },
  phi: { ten: 'Chi phí giả định mỗi round trip', hoi: 'Khi chạy backtest, bạn trừ bao nhiêu cho mỗi round trip (một lần mua rồi bán)?', o: {
    0: ['Không trừ gì', 'Equity curve sẽ đẹp nhất.'],
    0.25: ['0,25 điểm', 'Chỉ gồm thuế và phí, theo mức tạm tính của desk. Biểu phí hiện nay cao hơn, khoảng 0,43 điểm.'],
    0.95: ['0,95 điểm', 'Gồm thuế, phí và 0,7 điểm slippage theo sách.'],
    1.5: ['1,5 điểm', 'Trừ dư ra để phòng hờ.'] } },
  chinh: { ten: 'Cách tối ưu tham số', hoi: 'Bạn tối ưu tham số tới mức nào?', khac: 'Một cặp bạn tự chọn trên bảng', o: {
    vung: ['Một cặp, giữa vùng ổn định', 'Chọn cặp mà các cặp xung quanh cũng tốt.'],
    dinh: ['Một cặp, lấy đỉnh cao nhất', 'Chọn cặp có Sharpe cao nhất trong 175 cặp.'],
    thu: ['Mỗi thứ trong tuần một cặp riêng', 'Có năm cặp, mỗi cặp là cặp lãi nhất của thứ đó.'],
    muoi: ['Mỗi thứ và mỗi market regime một cặp', 'Có mười cặp, bám sát quá khứ nhất.'] } },
  boiDung: { ten: 'Ngưỡng dừng', hoi: 'Drawdown tới mấy lần max drawdown của bước 5 thì dừng thuật toán?', o: {
    1: ['1 lần', 'Khá chặt, thuật toán còn tốt cũng dễ bị dừng oan.'],
    1.5: ['1,5 lần', 'Mức vừa phải.'],
    2: ['2 lần', 'Khá rộng, nếu thuật toán hỏng thật thì bạn mất nhiều hơn mới biết.'] } },
  cachDungLai: { ten: 'Dùng tiền lãi', hoi: 'Khi có lãi, bạn làm gì với số tiền đó?', o: {
    rut: ['Rút lãi ra', 'Vốn giao dịch không đổi, nên rủi ro tính bằng tiền cũng giữ nguyên.'],
    kep: ['Để lại cho lãi sinh lãi', 'Vốn lớn dần, và drawdown tính bằng tiền cũng lớn dần.'] } },
  doiChuan: { ten: 'Benchmark', hoi: 'Bạn so kết quả của desk với cái gì?', o: {
    'phi-rui-ro': ['Lãi suất tiền gửi (risk-free rate)', 'Hợp với thuật toán mở và đóng vị thế trong ngày, có cả long lẫn short.'],
    vnindex: ['VN-Index', 'Hợp với thuật toán chỉ mua rồi nắm giữ cổ phiếu.'] } },
  leverage: { ten: 'Leverage', hoi: 'Bước 9 chạy với leverage mấy lần?', hien: (v) => (v === 1 ? 'Không dùng leverage' : `${String(v).replace('.', ',')} lần`), o: {
    1: ['Không dùng leverage', 'Lãi lỗ tính đúng trên số vốn bạn có.'],
    1.09: ['1,09 lần', 'Nửa mức Kelly của desk điển hình ở bài 45.'],
    2.17: ['2,17 lần', 'Đúng mức Kelly của desk điển hình ở bài 45. Mọi cú giảm cũng lớn hơn gấp đôi.'] } },
  vungBeta: { ten: 'Vùng beta cho phép', hoi: 'Khi chạy nhiều thuật toán, bạn cho beta chung dao động trong vùng nào?', o: {
    hep: ['0,8 tới 1,2', 'Vùng sách khuyên nên giữ.'],
    rong: ['0,5 tới 1,5', 'Sách coi là chấp nhận được. Ít tín hiệu bị chặn hơn, nhưng khi có cú sốc thì bị ảnh hưởng mạnh hơn.'] } },
  luatNghiNgo: { ten: 'Khi nghi ngờ thuật toán', hoi: 'Bạn có linh cảm thuật toán sắp hỏng, nhưng nó chưa chạm ngưỡng nào. Bạn làm gì?', o: {
    so: ['Ghi vào sổ ý tưởng, để thuật toán chạy tiếp', 'Điều bạn nghi ngờ sẽ thành giả thuyết cho lần phát triển sau.'],
    tay: ['Tự tay đóng bớt vị thế', 'Từ lúc đó, kết quả không còn là của thuật toán nữa.'] } },
};
