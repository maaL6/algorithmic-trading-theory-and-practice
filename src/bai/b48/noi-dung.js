import { mang, nguyen, so, theo, trong } from '../kiem.js';

const gia = (x) => so(x, 1081.3, 1082.7) && Math.abs(x * 10 - Math.round(x * 10)) < 1e-6;

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 9,
  kiemPhieu: (g) => trong(g, ['ghi-sai', 'bi-che', 'dong-ho', 'thao-tung']),
  kiemVan: (p) => !Array.isArray(p) && Object.keys(p).length > 0 && theo({
    mo: (x) => nguyen(x, 1, 3), dong: (x) => typeof x === 'string' && /^d\d$/.test(x), g: gia, c: gia, che: (x) => x === true,
    w: (x) => trong(x, [2, 1, 0.5, 0.25]), hep: (x) => x === true, n: (x) => mang(x, (v) => trong(v, [30, 100, 1000]), 3),
  })(p),
  tom: {
    y: 'Dữ liệu giá ở Việt Nam thường gộp mọi lần khớp trong khoảng 2 giây thành một dòng, nên nhiều mức giá không bao giờ hiện ra. Dữ liệu khớp lệnh của chính bạn bù được chỗ thiếu đó và cho bạn đo slippage thật.',
    choi: 'Tìm lệnh của mình trong mười lần khớp thật, đặt hai mức giá mà backtest không nhìn thấy, rồi xem phải gom bao nhiêu lệnh mới đo được slippage.',
  },
  thuatNgu: {
    goptick: ['Gộp tick (tick aggregation)', 'Nhiều lần khớp trong một khoảng thời gian ngắn được cộng lại rồi trả về thành một dòng duy nhất. Khối lượng vẫn đủ, nhưng các mức giá ở giữa thì mất.'],
  },
  cauHoi: [
    {
      id: 'b48-khop-bay-muoi',
      text: 'Thuật toán của bạn dùng [[lenhlo|limit order]] và khi chạy thật thì khớp được 70% số lệnh. [[kiemthu|Backtest]] trên dữ liệu gộp 2 giây lại chỉ báo 45%. Cách hiểu nào đúng nhất?',
      options: [
        { id: 'thieu', right: true, text: 'Backtest bỏ sót những mức giá chỉ chạm qua rất nhanh', why: 'Nếu giá chạm mức bạn đặt rồi quay đi trong chưa tới 2 giây thì dữ liệu gộp có thể không ghi lại. Backtest chưa hề tính những lệnh khớp thêm này lãi hay lỗ, nên bạn phải lấy giá khớp thật ra để tính lại.' },
        { id: 'gioi', text: 'Thuật toán chạy thật tốt hơn lúc backtest', why: 'Vẫn là bộ luật đó nên nó không tự dưng tốt lên được. Hai bên khác nhau ở dữ liệu đưa vào.' },
        { id: 'nhan-lai', text: 'Lãi thật sẽ gấp hơn 1,5 lần so với backtest', why: '70 ÷ 45 là tỷ lệ số lệnh khớp, không phải tỷ lệ tiền lãi. Những lệnh khớp thêm có thể lãi, cũng có thể lỗ, mà backtest thì chưa tính lệnh nào trong số đó.' },
        { id: 'hong', text: 'Hệ thống đang có lỗi, vì đúng ra chỉ khớp được khoảng 45% số lệnh', why: 'Dữ liệu khớp lệnh của công ty chứng khoán đáng tin hơn backtest. Khi hai bên lệch nhau thì bạn nên xem lại giả định của backtest trước.' },
      ],
    },
    {
      id: 'b48-mau-lech',
      text: 'Bạn chỉ chạy một thuật toán [[quantinh|price momentum]], lúc nào cũng dùng [[lenhthitruong|market order]], và đã có dữ liệu của 5.000 lần khớp. Giờ bạn sắp viết thuật toán thứ hai, chuyên đặt limit order. Dữ liệu cũ giúp được gì?',
      options: [
        { id: 'truot', right: true, text: 'Biết slippage của market order, nhưng chưa biết limit order khớp được bao nhiêu', why: 'Dữ liệu của bạn chính xác với những lệnh bạn từng đặt, nhưng không nói gì về loại lệnh bạn chưa đặt bao giờ. Muốn biết thì phải chạy thử limit order với số lượng nhỏ.' },
        { id: 'du', text: 'Đủ dùng rồi, vì 5.000 lần khớp là một mẫu rất lớn', why: 'Mẫu lớn giúp con số ổn định hơn, nhưng cả 5.000 lần đều là market order. Có thêm 5.000 lần nữa thì bạn vẫn chưa biết gì về limit order.' },
        { id: 'chinh-xac', text: 'Đủ dùng rồi, vì dữ liệu của chính mình thì chính xác tuyệt đối', why: 'Giá và giờ của từng lệnh thì đúng là chính xác. Nhưng câu bạn cần trả lời là một lệnh chờ ở mức giá đó có khớp không, mà trong dữ liệu này chưa có lệnh chờ nào.' },
        { id: 'khong', text: 'Không giúp được gì, phải gom lại từ đầu', why: 'Vẫn giúp được. Thuật toán mới sẽ có lúc phải thoát bằng market order, và bạn đã biết khi đó mất bao nhiêu slippage, giờ nào hay bị nặng nhất.' },
      ],
    },
    {
      id: 'b48-dung-chin-muoi',
      text: 'Lúc 10:15, dữ liệu giá đã đứng yên ở 1.700 suốt 90 giây. Cũng trong lúc đó, công ty chứng khoán vẫn báo lệnh của bạn khớp, lần lượt ở 1.698, 1.696 rồi 1.693. Bạn cho hệ thống làm gì?',
      options: [
        { id: 'ngung', right: true, text: 'Coi như dữ liệu hỏng: ngừng mở lệnh mới, lo vị thế đang giữ', why: 'Lệnh của bạn khớp ở 1.693 thì ở mức đó đang có người mua bán. Thị trường vẫn chạy, chỉ có dữ liệu giá của bạn bị đứng. Mở thêm lệnh lúc này là tính toán trên con số của 90 giây trước.' },
        { id: 'an-tam', text: 'Không làm gì, vì giá đứng yên thì chưa có chuyện gì', why: 'Trên màn hình, giá đứng yên và dữ liệu bị nghẽn trông giống hệt nhau. Các lệnh vừa khớp cho bạn biết đây là trường hợp thứ hai.' },
        { id: 'mua', text: 'Mua thêm ngay, vì đang khớp được rẻ hơn hẳn giá trên màn hình', why: 'Con số 1.700 trên màn hình đã cũ. So với nó thì mức nào trông cũng rẻ, trong khi giá thật đang rơi.' },
        { id: 'cho', text: 'Đợi dữ liệu chạy lại bình thường rồi mới quyết định', why: 'Trong lúc đợi, hệ thống vẫn mở lệnh mới theo giá cũ. Vị thế đang giữ cũng phải được theo dõi ngay, và bạn có sẵn giá khớp của chính mình để làm việc đó.' },
      ],
    },
  ],
};
