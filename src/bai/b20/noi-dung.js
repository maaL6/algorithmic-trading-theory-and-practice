import { banGhi, mang, theo, trong } from '../kiem.js';

const HS = ['btc', 'hai-san', 'cao', 'thap'], HOI = ['phi', 'gio', 'ban', 'tien'];
const hs = (x) => trong(x, HS), tre = (x) => trong(x, [1, 60, 300, 600, 3600, 21600, 86400]);

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 9,
  kiemPhieu: hs,
  kiemVan: theo({ hoi: (x) => banGhi(x, hs, (v) => mang(v, (h) => trong(h, HOI), 2)), ky: (x) => banGhi(x, hs, (v) => typeof v === 'boolean'), tre: (x) => mang(x, tre, 7), luat: tre }),
  tom: {
    y: 'Arbitrage là mua ở nơi rẻ và bán ở nơi đắt cùng một lúc. Cơ hội chỉ có thật khi mức chênh lớn hơn chi phí, bạn bán được ở bên giá cao, và hai lệnh khớp gần như đồng thời.',
    choi: 'Xét bốn cơ hội arbitrage, mỗi cơ hội được hỏi hai câu rồi quyết định làm hay bỏ qua, sau đó tìm xem hai lệnh được phép lệch nhau tối đa bao lâu.',
  },
  thuatNgu: {
    chanlenh: ['Leg', 'Một nửa của giao dịch ghép đôi: leg long là phần mua, leg short là phần bán. Hai leg đi ngược chiều nên bù trừ cho nhau.'],
  },
  cauHoi: [
    {
      id: 'b20-vang',
      text: 'Tiệm A bán vàng giá 80,0 triệu một lượng, còn tiệm B mua vào giá 80,3 triệu. Đi từ A sang B mất hai giờ, mà hôm nay giá vàng mỗi giờ thường xê dịch chừng 0,5 triệu. Mua ở A rồi đem sang B bán thì thực chất là làm gì?',
      options: [
        { id: 'cuoc', right: true, text: 'Đặt cược vào giá vàng trong hai giờ tới', why: 'Sau hai giờ, giá thường lệch chừng 0,7 triệu (chưa tới 1 triệu, vì hai giờ có lúc bù nhau), hơn gấp đôi mức chênh 0,3 triệu. Lúc mua và lúc bán cách nhau quá lâu nên bạn không giữ được mức chênh đó.' },
        { id: 'chac', text: 'Arbitrage, vì giá mua vào ở B cao hơn giá bán ra ở A', why: 'Như vậy mới đúng một nửa. Phải mua và bán gần như cùng lúc thì mới lấy được mức chênh đang thấy.' },
        { id: 'nhieu', text: 'Arbitrage, miễn là mang đủ nhiều vàng', why: 'Mang gấp mười thì cả lãi lẫn lỗ đều gấp mười. Khả năng lỗ của mỗi chuyến vẫn y như cũ.' },
        { id: 'phi', text: 'Một việc không làm được, vì tiền taxi ăn hết mức chênh', why: 'Tiền taxi vài trăm nghìn đúng là có làm giảm lãi, nhưng mang theo mười lượng thì chia ra không đáng kể. Còn rủi ro giá đổi trong hai giờ thì không chia nhỏ được.' },
      ],
    },
    {
      id: 'b20-nhanh-nhat',
      text: 'Bot của bạn nhanh nhất thị trường, lần nào cũng giành được cơ hội trước mọi người. Mức chênh thường gặp là 0,45%, còn phí của cả mua lẫn bán là 0,52%. Thay đổi nào giúp bot có lãi?',
      options: [
        { id: 'phi', right: true, text: 'Thương lượng để phí xuống dưới 0,45%', why: 'Mỗi lượt đang lỗ 0,07%. Muốn có lãi thì mức chênh phải rộng hơn hoặc phí phải thấp hơn. Mức chênh do thị trường quyết định, còn phí thì bạn thương lượng được.' },
        { id: 'nhanh', text: 'Thuê máy chủ đặt sát sàn để nhanh hơn nữa', why: 'Nhanh hơn thì giành được cơ hội trước người khác. Nhưng bot đã nhanh nhất rồi, và cơ hội giành được vẫn lỗ.' },
        { id: 'nhieu', text: 'Chạy nhiều lượt hơn mỗi ngày để bù cho lãi mỏng', why: 'Mỗi lượt đang lỗ chứ không phải lãi mỏng, nên chạy thêm lượt nào là lỗ thêm lượt đó.' },
        { id: 'don-bay', text: 'Dùng leverage 5 lần để mức chênh lớn hơn', why: 'Leverage nhân cả mức chênh lẫn phí lên 5 lần. Đang lỗ 0,07% mỗi lượt thì sẽ thành lỗ 0,35% trên vốn.' },
      ],
    },
    {
      id: 'b20-quy-dong',
      text: 'Chứng chỉ của một quỹ đang được mua bán ở giá 8.500 đồng, trong khi tài sản mà quỹ giữ trị giá 10.000 đồng cho mỗi chứng chỉ. Khoảng chênh này đã kéo dài cả năm và báo chí nhắc tới nhiều lần. Bạn nên hỏi câu nào trước?',
      options: [
        { id: 'rao', right: true, text: 'Người giữ chứng chỉ có đổi được ra tài sản của quỹ không?', why: 'Mức chênh lớn, ai cũng biết mà vẫn còn đó thì thường là có rào cản. Nếu quỹ không cho đổi, bạn chỉ mua được bên rẻ mà không bán được bên đắt.' },
        { id: 'von', text: 'Mình vay thêm được bao nhiêu tiền để mua cho nhiều?', why: 'Hỏi câu này tức là bạn đã tin chắc sẽ có lãi. Vay tiền để chờ một mức chênh có thể không bao giờ khép lại thì bạn sẽ mất dần tiền lãi vay.' },
        { id: 'bot', text: 'Bot đặt lệnh mất bao nhiêu phần nghìn giây?', why: 'Cơ hội đã nằm đó cả năm thì những người khác không lấy được vì lý do khác, chứ không phải vì chậm.' },
        { id: 'day', text: 'Giá 8.500 đồng đã là đáy hay chưa?', why: 'Người đoán hướng giá mới cần hỏi câu này. Arbitrage không cần biết giá lên hay xuống, chỉ cần làm được cả mua lẫn bán.' },
      ],
    },
  ],
};
