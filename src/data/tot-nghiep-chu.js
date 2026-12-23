// Chữ của bài cuối khóa. Bản tiếng Anh ở tot-nghiep-chu.en.js, cùng cấu trúc, trang dẫn theo ấn bản tiếng Anh.
// y: [ý, trang sách, ghi chú]. Không có trang nghĩa là ý của web. tu: thuật ngữ cho bấm lại khi tự chấm.
export const VIET = {
  1: { hoi: 'Kết quả của bước 1 là gì? Trước khi đi tiếp, bạn cần trả lời được những câu hỏi nào về ý tưởng của mình?', tu: ['lenhlo', 'lenhthitruong'], y: [
    ['Bộ luật mua bán đủ rõ để máy làm theo: mua hay bán, lúc nào, loại lệnh gì, giá nào, khối lượng bao nhiêu', '16, 34'],
    ['Lý do bộ luật đó có lãi, chẳng hạn thói quen hay cảm xúc nào khiến người khác chịu thiệt. Nói “trong quá khứ vẫn thế” là chưa đủ', '130, 199'],
    ['Điều gì xảy ra thì bạn sẽ bỏ ý tưởng, viết ra trước khi chạy thử', null, 'ý của web, phần bước 1 trong sách không nói']] },
  2: { hoi: 'Ở bước 2, bạn chọn dữ liệu dựa vào điều gì? Nguồn dữ liệu kém thì gây hại ra sao?', tu: ['dotre', 'dophu'], y: [
    ['Dữ liệu tùy vào ý tưởng: đa số chỉ cần loại cơ bản, ý tưởng phức tạp mới cần báo cáo tài chính hay số liệu vĩ mô', '18'],
    ['Nguồn phải ghi đủ, nên cần vài nguồn để đối chiếu xem có thiếu gì không', '97'],
    ['Nếu nguồn có latency cao thì lệnh được đặt theo giá đã cũ, nên lãi trong backtest có thể biến mất khi chạy thật', '96, 102']] },
  3: { hoi: 'Bước 3 xử lý những lỗi nào, và làm sao để không xóa nhầm dữ liệu đúng? Lỗi còn sót lại thì gây ra chuyện gì?', tu: ['nhintruoc'], y: [
    ['Tìm dòng bị thiếu, bị trùng, outlier, và những chỗ lệch ngày giờ giữa các nguồn', '18, 92, 94'],
    ['Đối chiếu với nguồn khác rồi mới sửa hoặc xóa, vì một ngày biến động mạnh thật cũng trông giống như lỗi', '94', 'lý do là của web'],
    ['Lỗi còn sót làm sai kết quả backtest, có khi trông như đang lãi. Ví dụ ghi sai giờ thì thuật toán biết tin trước khi tin được công bố', '92, 111']] },
  4: { hoi: 'Bước 4 trả lời câu hỏi nào, và chạy trên phần dữ liệu nào? Cần những gì thì kết quả mới đáng tin?', tu: ['trongmau', 'truotgia'], y: [
    ['Kiểm tra xem thuật toán có lãi không, chỉ trên khoảng 70% dữ liệu đầu (in-sample). 30% sau để dành làm out-of-sample', '18'],
    ['Trừ đủ thuế, phí và slippage', '19'],
    ['Có ít nhất 300 lệnh, vì ít hơn thì kết quả dễ chỉ là may mắn', '19']] },
  5: { hoi: 'Bước 5 tối ưu cái gì, và nên chọn bộ tham số nào? Dấu hiệu nào cho thấy thuật toán đã bị overfit?', tu: ['thamso', 'trongmau', 'quakhop'], y: [
    ['Thử nhiều bộ tham số, và chỉ dùng dữ liệu in-sample', '19, 122'],
    ['Chọn vùng ổn định, tức là các bộ lân cận cũng cho kết quả tốt, thay vì lấy một đỉnh cao đứng riêng lẻ', '19, 132'],
    ['Bị overfit là khi thêm luật, thêm tham số thì kết quả in-sample đẹp lên, còn kết quả trên dữ liệu mới lại kém đi', '121, 129']] },
  6: { hoi: 'Bước 5 đã cho kết quả đẹp, vì sao vẫn phải có bước 6? Vì sao chỉ nên mở phần out-of-sample một lần?', tu: ['trongmau', 'quakhop'], y: [
    ['Bước 5 đẹp có thể chỉ vì thuật toán được tối ưu trên chính dữ liệu đó, nên phải kiểm tra lại trên dữ liệu chưa dùng lần nào', '19, 133'],
    ['So với bước 5: nếu kết quả tương đồng thì đi tiếp, còn lệch xa thì nghi là overfitting và tìm lý do', '19, 134'],
    ['Mở đi mở lại nhiều lần thì sớm muộn cũng có một phiên bản đạt nhờ may, và phần này không còn là dữ liệu mới nữa', '136']] },
  7: { hoi: 'Paper trading cho biết điều gì mà backtest không cho biết? Trong lúc chạy phải giữ nguyên tắc gì, và khi nào thì được sang bước 8?', tu: ['trengiay', 'trongmau'], y: [
    ['Giá sắp tới chưa ai biết, kể cả người viết thuật toán, nên đánh giá khách quan hơn', '20, 142'],
    ['Tiêu chí phải viết bằng con số trước khi chạy. Giữa chừng không đổi luật hay tham số, đã đổi thì phải chạy lại từ đầu', '143–144'],
    ['Kết quả phải tương đồng với backtest out-of-sample thì mới sang tài khoản nhỏ', '20']] },
  8: { hoi: 'Chạy tài khoản nhỏ khác paper trading ở chỗ nào? Bạn đo gì, so với gì, và nếu lệch nhiều thì làm sao?', tu: ['khoplenh', 'truotgia', 'tylekhop'], y: [
    ['Lệnh thật phải chờ có người khớp, nên đo được slippage, fill rate và lỗi của hệ thống', '147–148'],
    ['So các số đo được với mức đã giả định khi backtest', '147–148'],
    ['Nếu lệch nhiều thì tìm xem giả định nào sai rồi mới tính chuyện tăng vốn, vì hiếm khi chỉ do xui', '149']] },
  9: { hoi: 'Lên giao dịch thật rồi thì bạn còn phải làm gì? Khi nào dừng thuật toán, và dùng leverage tới mức nào?', tu: ['mdd', 'nguongdung', 'donbay'], y: [
    ['Vẫn theo dõi, sửa lỗi, và so với kỳ vọng đã ghi trước: lãi, drawdown, slippage', '20, 152–153'],
    ['Dừng khi chạm ngưỡng đã viết trước, thường là một bội số của max drawdown. Không dừng theo cảm xúc', '153, 201–202'],
    ['Không dùng hết mức leverage được phép, vì leverage quá cao có thể biến một thuật toán tốt thành thua lỗ', '177–178']] },
};

// Tên ngắn cho nút chọn, lời đầy đủ hiện ngay dưới nút.
export const CACH = { vung: 'Giữa vùng ổn định', dinh: 'Đỉnh cao nhất', thu: '5 cặp theo thứ', muoi: '10 cặp' };

// Lời phê sau khi quyết định. Số truyền vào đã được viết sẵn thành chữ.
export const PHE = {
  khong: 'Ở thị trường này không giả thuyết nào có lợi thế.',
  hop: (g, caGrid) => `Thị trường này hợp với ${g}${caGrid ? ' và grid' : ''}.`,
  lai: (s) => `lãi ${s}`, lo: (s) => `lỗ ${s}`,
  boDung: 'Bạn đã thử đủ ba giả thuyết mà không cách nào đạt in-sample, nên không có gì để mở.',
  boSom: (ten) => `Cách “${ten}” đã đạt in-sample mà bạn bỏ trước khi mở phần out-of-sample, nên không biết nó có giữ được kết quả không.`,
  chuaDat: (loNam, lenh) => `Cách này không đạt ngay từ in-sample (${[loNam && `${loNam} mỗi năm`, lenh && `mới có ${lenh} lệnh`].filter(Boolean).join(' và ')}), nên đáng ra bạn không được mở phần out-of-sample.`,
  ngoaiLo: (s) => `Out-of-sample ${s} mỗi năm`,
  ngoaiGiam: (s, trong) => `Out-of-sample chỉ còn ${s} mỗi năm, chưa bằng một nửa mức ${trong} của in-sample`,
  vanChay: ', vậy mà bạn vẫn cho chạy.', nenBo: ', nên bạn bỏ là đúng.',
  mayMan: (s, bo) => `Năm sau ${bo ? 'lẽ ra ' : ''}lãi ${s}, nhưng đó chỉ là may mắn.`,
  phong: (s, dinh) => `Năm sau lẽ ra vẫn ${s}: lợi thế là có thật, nhưng ${dinh ? 'chọn đỉnh cao nhất' : 'quá nhiều cặp tham số'} đã làm kết quả in-sample phồng lên. Nếu lúc mở bạn dùng cặp giữa vùng ổn định thì thuật toán đã đạt.`,
  vanLai: (s, bo) => `Năm sau ${bo ? 'lẽ ra' : 'vẫn'} lãi ${s}, nhưng lúc quyết định bạn chưa biết điều đó.`,
  boDat: 'Cách này đạt cả hai tiêu chí mà bạn vẫn bỏ.',
  tranhLo: (s) => `Bỏ thì tránh được khoản lỗ ${s} năm sau, nhưng lúc quyết định bạn chưa biết điều đó.`,
  dungMaLo: 'Bạn làm đúng từng bước mà vẫn lỗ.',
  nhoMay: (n, lot) => `Trên ${n} thị trường không có lợi thế nào như thế này, grid với một cặp ở giữa vùng ổn định vẫn đạt cả hai tiêu chí ${lot} lần. Vì vậy mới cần paper trading, tài khoản nhỏ và ngưỡng dừng.`,
  quaCa: 'Bạn chỉ cho chạy sau khi đã đạt cả hai tiêu chí.',
};
