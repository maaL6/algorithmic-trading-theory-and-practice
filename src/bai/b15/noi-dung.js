import { mang, nguyen, theo, trong } from '../kiem.js';

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 11,
  kiemPhieu: (g) => trong(g, ['85', '95', '100']),
  kiemVan: theo({
    buoc: (x) => nguyen(x, 0, 2), // 0 chưa thả lệnh, 1 đã mở tới 14/4, 2 đã mở hết
    som: (x) => typeof x === 'boolean', // bán đầu phiên 15/4 thay vì chờ 100.000
    ban: (x) => nguyen(x, 77000, 105000) && x % 500 === 0,
    chon: (x) => mang(x, (c) => trong(c, ['them', 'giu', 'cat']), 6),
    doan: (x) => trong(x, ['nhieu', 'it', 'khong']),
  }),
  tom: {
    y: 'Mean reversion là mua khi giá xuống thấp hơn hẳn giá trị của công ty rồi bán khi giá quay về. Cái khó là ước cho đúng giá trị đó, và phải nhận ra khi giá trị thật đã giảm, vì lúc ấy giá càng xuống thì luật càng thấy rẻ.',
    choi: 'Đặt lệnh bán cho FPT rồi xem giá năm 2022 đi tới đâu, quyết định mua thêm hay cắt lỗ ở sáu công ty, sau đó xem stop-loss có giúp được một thuật toán không đọc tin hay không.',
  },
  cauHoi: [
    {
      id: 'b15-mat-khach',
      text: 'Cổ phiếu Y từ 50.000 rơi xuống 30.000 sau khi công ty mất khách hàng chiếm một nửa doanh thu. Bạn đang chạy luật [[hoiquy|mean reversion]]. Việc đầu tiên bạn nên làm là gì?',
      options: [
        { id: 'mua', text: 'Mua, vì giá đang rẻ hơn 40%', why: 'Rẻ hơn 40% là so với giá lúc công ty chưa mất khách. Mức giá cũ đó dành cho một công ty mà bây giờ đã khác rồi.' },
        { id: 'chia', text: 'Mua một nửa, giá xuống nữa thì mua nốt', why: 'Chia nhỏ giúp bạn có giá mua trung bình thấp hơn, nhưng vẫn chưa trả lời được bây giờ Y đáng bao nhiêu.' },
        { id: 'dinh-gia', right: true, text: 'Ước lại giá trị của Y rồi mới so với giá', why: 'Mean reversion cần hai con số là giá và giá trị. Tin này làm con số thứ hai không còn đúng nữa, nên phải ước lại trước khi nói là đắt hay rẻ.' },
        { id: 'cho', text: 'Chờ giá quay đầu tăng rồi mới mua theo', why: 'Đó là luật price momentum. Bạn dùng luật đó cũng được, nhưng nó không cho biết Y đáng bao nhiêu.' },
      ],
    },
    {
      id: 'b15-sai-so',
      text: 'Bạn ước mã K đáng 40.000 đồng và biết mình có thể sai 15% về cả hai phía. Giá đang là 37.000. Bạn đã nên mua chưa?',
      options: [
        { id: 'mua', text: 'Mua, vì 37.000 vẫn thấp hơn 40.000', why: 'Bạn biết mình có thể sai tới 15%, mà giá ở đây mới rẻ hơn 7,5%, tức là vẫn nằm trong khoảng có thể sai.' },
        { id: 'chua', right: true, text: 'Chưa, vì K có thể chỉ đáng 34.000', why: '40.000 trừ 15% là 34.000. Giá phải xuống dưới mức đó thì dù có ước sai hết mức, bạn vẫn không mua đắt. Khoảng chừa ra đó là margin of safety.' },
        { id: 'vo-nghia', text: 'Bỏ luôn, vì sai 15% thì định giá vô nghĩa', why: 'Định giá nào cũng có sai số. Biết sai số bao nhiêu thì mới biết phải chờ giá rẻ tới đâu.' },
        { id: 'ban', text: 'Bán, vì giá sắp rơi về 34.000', why: '34.000 là mức thấp nhất mà K có thể đáng giá theo cách bạn ước, không phải dự báo rằng giá sẽ về đó.' },
      ],
    },
    {
      id: 'b15-hai-nguoi',
      text: 'Trong phiên 14/4 ở Hình 04, giá quanh 93.000. Bạn A chạy price momentum vừa đặt mua, còn bạn B ước FPT đáng 85.000 vừa đặt bán. Hai lệnh khớp với nhau. Ai sai?',
      options: [
        { id: 'a', text: 'A sai, vì sau đó giá rơi về 76.000', why: 'Bạn biết chuyện xảy ra sau đó, còn A thì không. Một lần thua chưa đủ để bác bỏ một luật.' },
        { id: 'b', text: 'B sai, vì phiên đó giá vẫn đang tăng mạnh', why: 'B bán vì thấy giá đắt hơn mức mình ước. Giá đang tăng không cho biết B ước đúng hay sai.' },
        { id: 'mot', text: 'Chắc chắn một trong hai người đã đặt lệnh sai', why: 'Có người mua thì phải có người bán. Hai người dựa vào hai giả thuyết khác nhau, và về lâu dài cả hai đều có thể có lãi.' },
        { id: 'chua', right: true, text: 'Chưa biết được nếu chỉ nhìn một lệnh', why: 'A đặt cược rằng đà tăng còn kéo dài, còn B đặt cược rằng giá sẽ về mức bình thường. Phải backtest từng luật trên nhiều lệnh thì mới biết luật nào có lãi, và có lãi trong loại thị trường nào.' },
      ],
    },
  ],
};
