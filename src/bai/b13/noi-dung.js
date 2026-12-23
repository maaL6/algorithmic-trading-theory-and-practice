import { nguyen, theo, trong } from '../kiem.js';

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 9,
  kiemPhieu: (g) => trong(g, ['mat40', 'hoa', 'lai10', 'lai50']),
  kiemVan: theo({
    lo: (x) => typeof x === 'boolean', // đã tìm ra cách làm cho tổng cộng bị lỗ ở phần 1
    ca: (x) => nguyen(x, 1, 3),
    n: (x) => nguyen(x, 0, 10), // số hợp đồng đã chốt ở phần 2
    nop: (x) => trong(x, [0, 10, 50, 60]),
  }),
  tom: {
    y: 'Chiến lược market-neutral vừa mua vừa bán với rủi ro thị trường bằng nhau, nên lãi lỗ chỉ còn phụ thuộc vào việc rổ của bạn hơn hay kém thị trường. Khi beta khác 1 thì phải bán số hợp đồng khác, và luôn cần tiền mặt phòng khi bị margin call.',
    choi: 'Kéo thị trường và rổ cổ phiếu để xem khi nào bị lỗ, tìm số hợp đồng cần bán khi rổ nhạy hơn thị trường, rồi trả lời một cuộc gọi của công ty chứng khoán.',
  },
  thuatNgu: {
    chanlenh: ['Leg', 'Một nửa của giao dịch ghép đôi: leg long là phần mua, leg short là phần bán. Hai leg đi ngược chiều nên bù trừ cho nhau.'],
  },
  cauHoi: [
    {
      id: 'b13-may-hop-dong',
      text: 'Bạn đang giữ một rổ cổ phiếu trị giá 800 triệu đồng, có [[beta|beta]] bằng 0,9. Hợp đồng VN30 đang ở 1.200 điểm, mỗi điểm 100.000 đồng. Bạn cần bán mấy hợp đồng để danh mục gần như không còn lên xuống theo thị trường?',
      options: [
        { id: 'nam', text: '5 hợp đồng, như ví dụ trong sách', why: 'Ví dụ đó bán năm hợp đồng vì rổ trị giá 500 triệu, beta bằng 1 và chỉ số ở 1.000 điểm. Ở đây cả ba con số đều khác.' },
        { id: 'sau', right: true, text: '6 hợp đồng', why: 'Phần nhạy theo thị trường là 0,9 × 800 = 720 triệu. Một hợp đồng trị giá 1.200 × 100.000 đồng = 120 triệu. 720 ÷ 120 = 6.' },
        { id: 'bay', text: '7 hợp đồng', why: '800 ÷ 120 = 6,67, làm tròn thành 7. Bạn quên tính beta: rổ này chỉ nhạy bằng 0,9 lần thị trường nên cần bán ít hơn.' },
        { id: 'tam', text: '8 hợp đồng', why: '800 ÷ 100 = 8 chỉ đúng khi chỉ số ở 1.000 điểm và beta bằng 1. Ở đây bán tới 8 hợp đồng thì thị trường càng lên bạn càng dễ lỗ.' },
      ],
    },
    {
      id: 'b13-thua-chi-so',
      text: 'Cả năm chỉ số tăng 25%, còn danh mục [[trunglap|market-neutral]] của bạn lãi 6%. Bạn bè bảo bạn thua xa người chỉ mua rồi để đó. Nhận xét nào hợp lý?',
      options: [
        { id: 'bo-chan', text: 'Đáng lẽ nên bỏ leg short từ đầu năm', why: 'Đầu năm bạn chưa biết chỉ số sẽ tăng 25%. Bỏ leg short tức là chuyển sang đoán thị trường, đúng việc bạn đã chọn không làm.' },
        { id: 'hong', text: 'Chiến lược này hỏng, vì năm tăng mạnh mà vẫn thua chỉ số', why: 'Danh mục này được dựng ra để không ăn theo chỉ số, nên thua chỉ số trong một năm tăng mạnh là chuyện bình thường.' },
        { id: 'thuoc', right: true, text: 'Bạn bè so sai benchmark (mốc so sánh), vì 6% là nhờ chọn mã', why: 'Leg short đã triệt tiêu phần tăng 25% của thị trường, còn lại 6% là do rổ của bạn hơn chỉ số. Nếu chọn mã tốt như vậy trong một năm chỉ số giảm 25%, bạn cũng có thể kỳ vọng quanh mức đó.' },
        { id: 'an-toan', text: 'Lãi 6% chứng tỏ danh mục này không thể lỗ', why: 'Danh mục không còn sợ thị trường giảm, nhưng vẫn lỗ khi rổ kém chỉ số. Lãi được một năm chưa nói gì về năm bạn chọn sai mã.' },
      ],
    },
    {
      id: 'b13-gian-that',
      text: 'Suốt năm năm nay, hai mã A và B đi sát nhau. Tuần trước A báo mất hợp đồng chiếm một nửa doanh thu, tới nay đã giảm 20%, còn B đứng yên. Luật [[giaodichcap|pair trading]] của bạn báo mua A, bán B. Bạn làm gì?',
      options: [
        { id: 'vao', text: 'Vào lệnh, vì khoảng cách chưa bao giờ lớn như vậy', why: 'Khoảng cách lớn kỷ lục chỉ đáng mua khi không có lý do gì đằng sau. Ở đây có lý do thật, và nó có thể khiến khoảng cách này không bao giờ khép lại.' },
        { id: 'gap-doi', text: 'Vào gấp đôi, vì đã có leg short B che cho', why: 'Leg short chỉ che được khi cả thị trường cùng giảm. Nếu riêng A giảm tiếp thì bán B không cứu được đồng nào.' },
        { id: 'dao', text: 'Làm ngược lại: bán A, mua B', why: 'Tin đã ra và A đã giảm 20%. Làm ngược lại là cược rằng A còn giảm nữa, tức là một luật khác hẳn mà bạn chưa hề backtest.' },
        { id: 'khoan', right: true, text: 'Đứng ngoài, xem lại hai mã có còn giống nhau không', why: 'Luật này dựa trên giả định hai công ty giống nhau. A vừa mất nửa doanh thu, nên phải kiểm tra lại giả định đó trước khi tin rằng khoảng cách sẽ khép lại.' },
      ],
    },
  ],
};
