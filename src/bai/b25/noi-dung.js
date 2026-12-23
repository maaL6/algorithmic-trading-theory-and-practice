import { banGhi, theo, trong } from '../kiem.js';
import { DUNG } from './mo-phong.js';

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 10,
  kiemPhieu: (g) => trong(g, ['da', 'nguoc', 'haimuoi', 'chat']),
  // tin: kết luận sau 5, 20, 100, 500 lần (q: còn tăng tiếp, h: quay đầu). xep: thẻ đang ở nhóm nào. cham: đã chấm.
  kiemVan: theo({
    tin: (x) => typeof x === 'string' && /^[qh]{0,4}$/.test(x),
    xep: (x) => banGhi(x, (k) => Object.hasOwn(DUNG, k), (v) => trong(v, ['nt', 'cx'])),
    cham: (x) => x === true,
  }),
  tom: {
    y: 'Tâm lý đám đông giải thích được cả chuyện giá còn tăng tiếp lẫn chuyện giá quay đầu, nên nó chỉ giúp bạn đặt giả thuyết. Muốn biết hướng nào đúng thì phải xem đủ nhiều dữ liệu.',
    choi: 'Kết luận xem sau năm phiên tăng thì giá đi hướng nào khi dữ liệu nhiều dần lên, rồi xếp tám câu nói trong nhóm chat theo cách sửa.',
  },
  thuatNgu: {
    hanhvi: ['Behavioral finance', 'Ngành nghiên cứu vì sao người ta thiếu lý trí khi quyết định chuyện tiền bạc, và vì sao cứ lặp lại cùng một kiểu sai. Tiếng Việt gọi là tài chính hành vi.'],
    nhanthuc: ['Cognitive error', 'Sai vì suy luận sai, nên thường sửa được khi có thêm thông tin hoặc được giải thích. Sách gọi là lỗi về nhận thức.'],
    camxuc: ['Emotional bias', 'Quyết định bị lệch vì cảm xúc như sợ, tiếc hay tự mãn. Biết rồi vẫn khó bỏ, nên phải đặt luật để chặn. Sách gọi là thiên kiến cảm xúc.'],
    sanco: ['Availability bias', 'Thứ gì dễ nhớ thì tưởng là hay xảy ra. Vừa thấy giá tăng năm phiên thì tin là ngày mai cũng tăng. Sách gọi là thiên kiến sẵn có.'],
  },
  cauHoi: [
    {
      id: 'b25-ve-lai-50',
      text: 'Bạn mua ở 50.000 đồng, giá giờ còn 38.000. Bạn thừa nhận tin xấu là thật, nhưng vẫn nói: “Về lại 50.000 là tôi bán.” Hai bias nào đang chi phối bạn?',
      options: [
        { id: 'neo-lo', right: true, text: 'Anchoring (bám vào giá cũ) và loss aversion (sợ nhận lỗ)', why: 'Con số 50.000 chỉ là giá bạn từng mua, thị trường không hề biết nó. Bạn chờ đúng mức đó vì bán thấp hơn là phải nhận lỗ.' },
        { id: 'xacnhan', text: 'Confirmation bias (chỉ nghe tin hợp ý) và hindsight bias (tưởng mình biết trước)', why: 'Confirmation bias là lờ tin xấu đi, còn ở đây bạn đã thừa nhận tin xấu. Hindsight bias là nhớ lại thành “tôi biết trước rồi”, và bạn cũng không nói như vậy.' },
        { id: 'tutin', text: 'Overconfidence (quá tự tin) và illusion of control (tưởng điều khiển được giá)', why: 'Bạn không nói mình giỏi, cũng không nghĩ mình điều khiển được giá. Bạn chỉ không muốn bán khi đang lỗ.' },
        { id: 'sohuu', text: 'Availability bias (tin thứ dễ nhớ) và framing (bị cách hỏi dẫn dắt)', why: 'Ở đây không có tin nào dễ nhớ chi phối bạn, cũng không có ai đổi cách hỏi. Thứ giữ bạn lại là con số giá mua.' },
      ],
    },
    {
      id: 'b25-cau-dung-duoc',
      text: 'Bốn đồng nghiệp gửi ý tưởng cho thuật toán. Ý nào đem đi backtest được ngay?',
      options: [
        { id: 'luat', right: true, text: 'Sau năm phiên tăng liền cộng lại trên 10%, short hợp đồng VN30 rồi giữ năm phiên thì có lãi sau phí', why: 'Ý này có điều kiện vào lệnh, sản phẩm, thời gian giữ và chi phí. Quan trọng nhất là nó có thể sai: chạy ra lỗ thì bỏ.' },
        { id: 'hungphan', text: 'Nhà đầu tư nhỏ lẻ hay hưng phấn quá mức ở cuối đợt tăng, nên cuối đợt tăng thường là lúc nguy hiểm', why: 'Nhận xét này có thể đúng, nhưng khi nào là “cuối đợt tăng” thì chỉ biết được sau khi đợt tăng đã hết. Thuật toán không có gì để tính.' },
        { id: 'solo', text: 'Thị trường còn tăng nữa vì đám đông đang sợ lỡ cơ hội', why: 'Câu này nghe có lý, nhưng không nói tăng tới bao giờ, cũng không nói thấy gì thì coi là sai. Kết quả nào nó cũng giải thích được.' },
        { id: 'thongminh', text: 'Mua khi cảm xúc của đám đông lên cao nhất, rồi bán khi nó dịu lại', why: 'Muốn chạy được thì phải nói đo cảm xúc bằng con số nào. Chưa có cách đo thì mỗi người hiểu một kiểu.' },
      ],
    },
    {
      id: 'b25-lan-nay-khac',
      text: 'Bạn tự viết một luật: lỗ 3% thì bán. Hai lần gần đây giá chạm đúng mức đó, bạn nhìn màn hình, nghĩ “lần này khác” rồi không bấm bán. Vì sao phải cắt lỗ thì bạn thuộc lòng. Làm gì để lần tới luật này được giữ?',
      options: [
        { id: 'may', right: true, text: 'Cài cho thuật toán tự gửi lệnh bán khi lỗ 3%', why: 'Bạn không thiếu thông tin. Nỗi sợ nhận lỗ làm tay bạn khựng lại đúng lúc phải bấm, nên hãy giao việc đó cho thuật toán và cài từ lúc còn bình tĩnh.' },
        { id: 'doc', text: 'Đọc thêm về loss aversion để lần sau tỉnh táo hơn', why: 'Đọc thêm thì hợp với cognitive error, tức là khi bạn suy luận sai. Ở đây bạn biết rõ mà vẫn không làm, và gọi được tên cảm giác đó cũng không làm việc bấm bán dễ hơn.' },
        { id: 'noi', text: 'Nới mức cắt lỗ lên 6% cho đỡ phải khó xử', why: 'Tới 6% bạn sẽ gặp lại đúng cảm giác đó, với khoản lỗ lớn gấp đôi.' },
        { id: 'chuong', text: 'Đặt chuông báo khi lỗ 3%, rồi tự tay bán', why: 'Hai lần vừa rồi bạn cũng đã biết giá chạm mức đó. Chuông chỉ báo tin, còn chỗ hỏng nằm ở lúc bấm bán.' },
      ],
    },
  ],
};
