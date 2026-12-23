import { mang, nguyen, theo, trong } from '../kiem.js';

const co = (x) => x === true;
const hop = theo({
  ve: co, chon: (x) => mang(x, (i) => nguyen(i, 0, 5), 2) && new Set(x).size === x.length, lat: co,
  ma: (x) => trong(x, ['FPT', 'NSC']), luat: (x) => trong(x, ['mot', 'muoi', 'giam']), tien: (x) => typeof x === 'boolean',
  xao: (x) => mang(x, (k) => /^(FPT|NSC)-(mot|muoi|giam)$/.test(k), 6), dai: (x) => trong(x, [60, 250, 1000]),
});

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 9,
  kiemPhieu: (g) => nguyen(g, 0, 100),
  kiemVan: (p) => !Array.isArray(p) && hop(p) && Object.keys(p).length > 0,
  tom: {
    y: 'Giá hoàn toàn ngẫu nhiên vẫn tạo ra những biểu đồ trông như có xu hướng, và quyết định sai vẫn có thể lãi vài lần liền. Muốn tin là có pattern thì bạn phải kiểm tra qua thật nhiều giao dịch và giải thích được tiền lãi đến từ đâu.',
    choi: 'Xem 100 mã có giá ngẫu nhiên, tìm hai cổ phiếu thật trong sáu biểu đồ, rồi chọn một luật mua bán và chạy lại nó trên giá đã xáo thứ tự.',
  },
  thuatNgu: {
    phepxao: ['Shuffle test', 'Xáo ngẫu nhiên thứ tự các phiên thật nhiều lần, lần nào cũng chạy lại luật. Nếu trên giá đã xáo mà luật vẫn thường lãi ngang lúc đầu thì chưa có gì cho thấy khoản lãi đến từ một pattern. Trong thống kê, cách này gọi là permutation test.'],
  },
  cauHoi: [
    {
      id: 'b49-cuoc-thi',
      text: 'Công ty mở một cuộc thi: 1.000 nhân viên, mỗi người đặt năm [[lenh|lệnh]] trong một ngày, mỗi lệnh thắng hoặc thua cùng một số tiền. Cuối ngày có 30 người thắng cả năm lệnh. Sếp muốn giao tiền thật cho họ. Bạn nói gì?',
      options: [
        { id: 'xu', right: true, text: 'Tung đồng xu cũng ra chừng ấy người, nên chưa chọn được ai', why: 'Tung đồng xu mà thắng năm lần liên tiếp thì xác suất là 1/32, nên trong 1.000 người sẽ có khoảng 31 người làm được. Vì vậy con số 30 không hơn gì may rủi. Muốn biết ai giỏi thật, bạn phải xem thêm vài trăm lệnh của từng người.' },
        { id: 'hiem', text: 'Nên giao, vì xác suất thắng cả năm lệnh chỉ khoảng 3%', why: 'Mức 3% là tính cho một người được chọn từ trước. Khi có tới 1.000 người cùng thử thì dù không ai giỏi, vẫn sẽ có khoảng 31 người thắng cả năm lệnh.' },
        { id: 'them', text: 'Cho 30 người thi thêm năm lệnh, ai thắng hết thì giao tiền', why: 'Kể cả khi cả 30 người chỉ tung đồng xu, xác suất có ít nhất một người lại thắng năm lần liên tiếp vẫn là khoảng 61%. Rất có thể bạn sẽ tìm được một người như thế mà vẫn không biết người đó giỏi hay may.' },
        { id: 'gop', text: 'Giao đều cho cả 30 người, vì gộp lại thì may rủi sẽ triệt tiêu', why: 'Gộp 30 người không có lợi thế thì vẫn được một nhóm không có lợi thế. May rủi của từng người bù trừ cho nhau, còn thuế phí thì cộng dồn.' },
      ],
    },
    {
      id: 'b49-xao-410',
      text: 'Một luật lãi 22% trên năm năm giá thật, đã trừ thuế phí. Bạn [[phepxao|xáo thứ tự]] các phiên 1.000 lần, lần nào cũng chạy lại luật, và có 410 lần nó lãi hơn 22%. Bạn kết luận gì?',
      options: [
        { id: 'chua', right: true, text: 'Chưa thấy pattern nào, vì giá đã xáo vẫn hay cho lãi như vậy', why: 'Khi xáo thứ tự thì mọi pattern đều mất, vậy mà cứ 10 lần thì có khoảng 4 lần luật lãi hơn trước. Có thể đơn giản là cổ phiếu này đã tăng nhiều trong năm năm đó, nên ai giữ nó cũng có lãi.' },
        { id: 'ben', text: 'Luật này rất tốt, vì giá đã bị xáo mà nó vẫn có lãi', why: 'Nghe thì có vẻ như luật chạy tốt trong mọi hoàn cảnh. Nhưng giá đã xáo thì không còn gì để dự đoán, nên có lãi ở đó nghĩa là lãi không phải nhờ luật.' },
        { id: 'xao-them', text: 'Chưa kết luận được, phải xáo thêm 10.000 lần nữa cho chắc', why: 'Xáo thêm chỉ làm con số 41% chính xác hơn một chút. Nó cách mức 5% rất xa, nên thêm 10.000 lần cũng không làm bạn đổi kết luận.' },
        { id: 'tham-so', text: 'Chỉnh tham số tới khi chỉ còn dưới 50 lần lãi hơn thì dùng được', why: 'Làm như vậy là chỉnh thuật toán cho vừa khít với chính shuffle test. Khi thử đủ nhiều bộ tham số thì ngay cả trên giá ngẫu nhiên cũng sẽ có một bộ vượt qua được.' },
      ],
    },
    {
      id: 'b49-ly-do',
      text: 'Hai thuật toán cùng lãi 60% khi chạy [[kiemthu|backtest]] và cùng vượt qua shuffle test. A mua trước ngày các quỹ chỉ số buộc phải mua theo lịch đã công bố. B mua vào phiên thứ 17 sau mỗi đêm trăng tròn. Bạn có 100 triệu đồng để giao. Bạn chọn thế nào?',
      options: [
        { id: 'a', right: true, text: 'A, vì biết tiền lãi đến từ ai và nhận ra được lúc nó hết', why: 'Với A, bạn kiểm tra được lý do có còn đúng không: các quỹ có còn mua theo lịch đó không, đã có quá nhiều người mua trước chưa. Khi lý do không còn thì bạn biết để dừng. Với B, bạn chỉ biết khi đã lỗ.' },
        { id: 'b', text: 'B, vì ít người nghĩ tới nên chưa bị khai thác hết', why: 'Đúng là ít người làm kiểu này. Nhưng nếu thử đủ nhiều con số như 17 thì kiểu gì cũng có một con số cho kết quả đẹp trên dữ liệu cũ, và không có lý do gì để nó lặp lại.' },
        { id: 'nhu-nhau', text: 'Cái nào cũng được, vì số liệu giống nhau thì rủi ro cũng giống nhau', why: 'Số liệu giống nhau chỉ cho biết kết quả trong quá khứ giống nhau. Khi thuật toán bắt đầu lỗ, với A bạn biết phải kiểm tra chỗ nào, còn với B thì không.' },
        { id: 'chia', text: 'Chia đôi, mỗi thuật toán 50 triệu để khỏi phải chọn', why: 'Chia đôi thì đỡ thiệt hại hơn nếu một bên hỏng. Nhưng một nửa số tiền vẫn nằm ở B, một thuật toán mà bạn không giải thích được và cũng không biết khi nào nên dừng.' },
      ],
    },
  ],
};
