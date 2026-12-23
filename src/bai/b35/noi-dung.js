import { mang, nguyen, theo, trong } from '../kiem.js';

const luat = (x) => nguyen(x, 0, 15);
const khac = (x) => new Set(x).size === x.length;
export const VAN_TOI_DA = 12;

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 10,
  kiemPhieu: (g) => trong(g, ['ba', 'hai', 'mot']),
  kiemVan: theo({
    v: (x) => mang(x, theo({
      chon: (c) => mang(c, luat, 8) && khac(c),
      bo: (c) => mang(c, luat, 16) && khac(c),
      xong: (c) => typeof c === 'boolean',
    }), VAN_TOI_DA) && x.every((d) => Array.isArray(d.chon) && Array.isArray(d.bo)),
    mo: (x) => typeof x === 'boolean',
    xem: (x) => trong(x, ['luat', 'cap']),
  }),
  tom: {
    y: 'Thuật toán có thể rất đẹp trên dữ liệu đã dùng để tối ưu mà lại thua trên dữ liệu mới, vì nó học thuộc cả noise. Sách đưa ra năm cách để tránh overfitting.',
    choi: 'Để máy gợi ý thêm từng luật vào thuật toán, tự quyết định khi nào dừng, rồi xem kết quả sau một năm.',
  },
  thuatNgu: {
    taphuanluyen: ['Training set', 'Phần dữ liệu quá khứ dùng để chọn luật và tối ưu tham số. Kết quả đẹp trên phần này chưa nói lên điều gì.'],
    taphieuchinh: ['Validation set', 'Phần dữ liệu quá khứ để riêng, không dùng để tối ưu mà chỉ dùng để xem nên dừng ở phiên bản nào.'],
    chuakhop: ['Underfitting', 'Thuật toán còn quá đơn giản: thêm một luật đúng thì kết quả tốt lên ngay cả trên dữ liệu chưa dùng để tối ưu.'],
  },
  cauHoi: [
    {
      id: 'b35-sau-trong-175',
      text: 'Bạn chạy backtest 175 bộ tham số cho một ý tưởng mới. Có 169 bộ lỗ và 6 bộ lãi nằm rải rác, trong đó một bộ lãi tới 90%. Bạn đang có 200 triệu đồng chưa dùng tới. Bạn sẽ làm gì?',
      options: [
        { id: 'chin-muoi', text: 'Chạy thử bộ lãi 90% với một phần vốn nhỏ', why: 'Dùng ít vốn chỉ giúp bạn lỗ ít hơn chứ không làm ý tưởng đúng hơn. Bộ này là kết quả đẹp nhất trong 175 lần thử, mà kết quả đẹp nhất thường là kết quả gặp may nhất.' },
        { id: 'ca-sau', text: 'Chia tiền cho cả 6 bộ có lãi để phân tán rủi ro', why: 'Sáu bộ này dùng chung một ý tưởng và chung một đoạn dữ liệu quá khứ. Chia tiền ra như vậy thực chất vẫn là đặt cược sáu lần vào cùng một chỗ.' },
        { id: 'bo', right: true, text: 'Dừng lại và bỏ giả thuyết này', why: 'Có tới 169 trên 175 bộ bị lỗ thì nhiều khả năng giả thuyết này không hợp với thị trường. Vài bộ có lãi có thể chỉ do ngẫu nhiên hoặc overfitting (tr. 132).' },
        { id: 'chinh-them', text: 'Chạy grid search kỹ hơn quanh bộ 90% để tìm bộ còn tốt hơn', why: 'Càng thử nhiều trên cùng một đoạn dữ liệu thì càng dễ gặp may, nên kiểu gì bạn cũng tìm ra bộ đẹp hơn. Con số tìm được theo cách này càng đẹp thì càng khó tin.' },
      ],
    },
    {
      id: 'b35-thu-tu',
      text: 'Sau khi thêm luật “không giao dịch thứ Tư”, lãi in-sample tăng từ 24% lên 31% một năm. Không ai trong đội giải thích được vì sao thứ Tư lại khác các ngày khác. Chiều nay phải chốt phiên bản để chạy. Bạn xử lý luật này thế nào?',
      options: [
        { id: 'giu', text: 'Giữ lại, vì chênh 7 điểm phần trăm thì khó mà do may', why: 'Trong năm ngày kiểu gì cũng có một ngày tệ nhất. Bỏ đúng ngày đó ra khỏi quá khứ thì lãi backtest gần như chắc chắn tăng, dù thứ Tư chẳng có gì đặc biệt.' },
        { id: 'bo', right: true, text: 'Bỏ ra, tới khi nào giải thích được lý do', why: 'Không biết vì sao luật đúng thì bạn cũng không biết khi nào nó hết đúng để dừng (tr. 130). Nếu muốn giữ luật này, hãy tìm một giả thuyết về thứ Tư rồi kiểm tra trên phần dữ liệu chưa đụng tới.' },
        { id: 'nua', text: 'Giữ một nửa: thứ Tư vẫn giao dịch nhưng chỉ dùng nửa vốn', why: 'Dùng nửa vốn vẫn là một luật riêng cho thứ Tư, học ra từ đúng đoạn dữ liệu đó. Noise giảm một nửa thì vẫn là noise.' },
      ],
    },
    {
      id: 'b35-dinh-vung',
      text: 'Bạn có hai bộ tham số của cùng một thuật toán. Bộ P đạt Sharpe 1,5 nhưng các bộ ngay cạnh chỉ đạt 0,3 tới 0,6. Bộ Q đạt Sharpe 1,3 và các bộ ngay cạnh đều đạt 1,1 tới 1,3. Bạn chỉ được chọn một bộ để chạy. Chọn bộ nào?',
      options: [
        { id: 'p', text: 'Bộ P, vì 1,5 lớn hơn 1,3', why: 'Chỉ riêng bộ này đạt 1,5, còn các bộ ngay cạnh đều thấp. Sang năm tham số tốt nhất chỉ cần xê dịch một bậc là P rơi xuống 0,3 tới 0,6, tức là mất hơn một nửa.' },
        { id: 'giua', text: 'Lấy trung bình tham số của P và Q', why: 'Lấy trung bình là tạo ra một bộ thứ ba mà bạn chưa hề xem kết quả. Trên heatmap, nằm giữa hai điểm cao thường lại là một chỗ thấp.' },
        { id: 'q', right: true, text: 'Bộ Q, dù backtest kém P 0,2', why: 'Lệch đi một bậc thì Q vẫn còn ít nhất 1,1. Chọn Q không bảo đảm năm sau tốt hơn P, nhưng kết quả sẽ ít phụ thuộc vào may mắn hơn (tr. 132).' },
      ],
    },
  ],
};
