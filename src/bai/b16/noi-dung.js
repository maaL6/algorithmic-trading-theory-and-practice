import { mang, nguyen, theo, trong } from '../kiem.js';

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 11,
  kiemPhieu: (g) => nguyen(g, 0, 100),
  kiemVan: theo({
    tra: (x) => nguyen(x, 21000, 49000) && x % 500 === 0, // giá cao nhất chịu trả khi tin 70%
    chon: (x) => mang(x, (c) => trong(c, ['mua', 'bo']), 6),
    lan: (x) => nguyen(x, 1, 2000),
    den: (x) => nguyen(x, 5, 30),
    ngay: (x) => x === 'khong' || nguyen(x, 5, 30),
  }),
  tom: {
    y: 'Event-driven là mua bán quanh một sự kiện lớn, như một công ty được mua lại, khi bạn tin là thị trường đang định giá sai sự kiện đó. Người theo cách này thua lỗ nhiều nhất là vì chính họ ước sai mức ảnh hưởng của sự kiện.',
    choi: 'Trả giá cho một thương vụ M&A, chọn mua hay bỏ qua sáu thương vụ khác, rồi quyết định mua cổ phiếu NSC lúc nào sau tin chiến tranh năm 2022.',
  },
  cauHoi: [
    {
      id: 'b16-ngam-tin',
      text: 'Công ty C được chào mua với giá 30.000 đồng. Trước khi có tin, giá là 22.000, còn hôm nay là 29.500. Nếu thương vụ đổ bể, giá sẽ về lại 22.000. Thị trường đang ngầm tin thương vụ có khoảng bao nhiêu phần trăm khả năng thành công?',
      options: [
        { id: 'p50', text: '50%, vì chỉ có hai khả năng xảy ra', why: 'Có hai khả năng không có nghĩa là chúng ngang nhau. Nếu thị trường tin là 50% thì giá chỉ ở khoảng 26.000.' },
        { id: 'p94', right: true, text: 'Khoảng 94%', why: '(29.500 − 22.000) ÷ (30.000 − 22.000) = 93,75%. Bạn chỉ nên mua khi có lý do để tin rằng khả năng thành công còn cao hơn con số này.' },
        { id: 'p98', text: 'Khoảng 98%', why: '29.500 ÷ 30.000 = 98,3%, nhưng phép chia này bỏ quên mức giá khi thương vụ đổ bể. Phải lấy quãng giá đã đi, chia cho cả quãng từ 22.000 tới 30.000.' },
        { id: 'p100', text: '100%, vì công ty đã công bố chính thức', why: 'Nếu ai cũng tin chắc thì giá đã lên sát 30.000. Khoản 500 đồng còn lại là phần trả cho người chịu rủi ro thương vụ đổ bể.' },
      ],
    },
    {
      id: 'b16-bao',
      text: 'Một cơn bão lớn sắp vào vùng trồng cà phê. Bạn định mua cổ phiếu một công ty bán phân bón, vì nghĩ rằng “nông nghiệp sẽ biến động”. Chỗ yếu đầu tiên của ý tưởng này là gì?',
      options: [
        { id: 'bieu-do', text: 'Chưa xem biểu đồ giá của công ty phân bón', why: 'Event-driven dựa vào chuyện sự kiện làm lợi nhuận của công ty thay đổi ra sao. Nếu chưa có lý do thì biểu đồ đẹp cũng không bù được.' },
        { id: 'cham', text: 'Đã quá muộn, đáng lẽ phải mua trước khi có tin bão', why: 'Có thể đã muộn thật, nhưng ý tưởng này yếu từ trước đó: bạn chưa biết cơn bão làm công ty lãi thêm hay lỗ đi.' },
        { id: 'thien-tai', text: 'Thiên tai không phải loại sự kiện để giao dịch', why: 'Sách có xếp thảm họa tự nhiên vào nhóm này (tr. 50). Loại sự kiện thì không sai, chỉ là chưa ai chỉ ra nó ảnh hưởng thế nào tới lợi nhuận.' },
        { id: 'chuoi', right: true, text: 'Chưa nói được vì sao bão lại làm công ty này lãi thêm', why: 'Khi mất mùa, có khi nông dân lại mua ít phân bón hơn, tức là ngược với điều bạn nghĩ. Bạn phải viết ra được từng bước, từ cơn bão cho tới lợi nhuận của công ty.' },
      ],
    },
    {
      id: 'b16-nsc-vi-dau',
      text: 'NSC tăng mạnh ngay sau khi chiến tranh nổ ra. Muốn biết có phải giá tăng vì chiến tranh hay không, bạn nên xem gì trước?',
      options: [
        { id: 'cung-nganh', right: true, text: 'Giá các công ty cùng ngành, và tin riêng của NSC lúc đó', why: 'Nếu cả ngành cùng tăng thì chiến tranh là một lời giải thích hợp lý. Còn nếu chỉ NSC tăng, mà lúc đó công ty lại vừa có tin riêng như kết quả kinh doanh hay cổ tức, thì lý do có thể nằm ở tin riêng đó.' },
        { id: 'thoi-gian', text: 'Không cần xem gì, tăng ngay sau tin thì chắc chắn là do tin', why: 'Tuần nào cũng có hàng chục tin. Hai việc xảy ra sát nhau chưa đủ để nói việc này gây ra việc kia. Chính cuốn sách cũng chỉ viết là “có thể” (tr. 51).' },
        { id: 'chart', text: 'Khối lượng giao dịch của NSC hôm đó', why: 'Khối lượng cho biết có nhiều người mua bán, nhưng không cho biết họ mua vì lý do gì.' },
        { id: 'lua-mi', text: 'Giá lúa mì thế giới có tăng cùng lúc hay không', why: 'Cũng nên xem, nhưng chưa đủ. NSC bán giống cây trồng ở trong nước, nên lúa mì tăng giá chưa chắc đã giúp họ lãi thêm. Phải so với các công ty cùng ngành thì mới thấy được phần tăng riêng của NSC.' },
      ],
    },
  ],
};
