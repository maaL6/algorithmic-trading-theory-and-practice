import { banGhi, nguyen, theo, trong } from '../kiem.js';

const vt = (x) => nguyen(x, -40, 40) && x % 10 === 0;
const muc = (x) => nguyen(x, 40, 120) && x % 10 === 0;

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 9,
  kiemPhieu: (g) => trong(g, ['120', '80', '60', '40']),
  kiemVan: (p) => !Array.isArray(p) && Object.keys(p).length > 0 && theo({
    mo: (x) => nguyen(x, 1, 3), vt: (x) => banGhi(x, (k) => trong(k, ['A', 'B', 'C']), vt), ket: (x) => x === true,
    khac: muc, tim1: (x) => x === true, doan: (x) => trong(x, [3, 8, 16]), giong: muc, tim2: (x) => x === true,
  })(p),
  tom: {
    y: 'Gộp nhiều thuật toán vào một tài khoản thì cần ít vốn hơn, vì long và short bù cho nhau. Đổi lại, có lúc tài khoản hết vốn và bạn phải bỏ lỡ vài tín hiệu.',
    choi: 'Kéo vị thế của ba thuật toán cho tới khi tài khoản chung thiếu vốn, rồi tìm mức vốn nhỏ nhất mà vẫn theo được gần hết tín hiệu.',
  },
  thuatNgu: {
    congsuat: ['Capacity', 'Phần trăm tín hiệu mà tài khoản đủ vốn để làm theo. Capacity 99% nghĩa là cứ 100 tín hiệu thì bỏ lỡ 1.'],
    hangdoi: ['Priority queue', 'Hàng chờ của các tín hiệu sắp được gửi thành lệnh, tín hiệu quan trọng đứng trước. Tín hiệu nào chờ quá lâu thì bị bỏ.'],
  },
  cauHoi: [
    {
      id: 'b46-hai-ben',
      text: 'Hai thuật toán dùng chung một tài khoản, mỗi thuật toán giữ tối đa 40 hợp đồng. A đang long 15 nên còn mở thêm được 25. B đang short 35 nên còn mở thêm được 5. Tính theo cách của sách thì cần vốn cho bao nhiêu hợp đồng, và con số đó có chắc là luôn đủ không?',
      options: [
        { id: 'nam-muoi', right: true, text: '50 hợp đồng, nhưng vẫn có lúc không đủ', why: '|15 − 35| + 25 + 5 = 50, trong khi tách riêng thì cần 80. Nhưng nếu có hôm cả hai cùng long tối đa thì cần tới 80, và 50 sẽ thiếu.' },
        { id: 'chac', text: '50 hợp đồng, và lúc nào cũng đủ', why: 'Phép tính này chỉ dựa vào vị thế của hôm nay. B đang short 35 vẫn có thể đổi chiều sang long 40, và phép tính không tính tới chuyện đó.' },
        { id: 'tam-muoi', text: '80 hợp đồng, vì mỗi bên giữ tối đa 40', why: '80 là vốn cho hai tài khoản riêng. Khi dùng chung một tài khoản, long 15 và short 35 bù cho nhau, nên bạn chỉ phải đặt margin cho short 20.' },
        { id: 'hai-muoi', text: '20 hợp đồng, vì bù cho nhau xong chỉ còn short 20', why: '20 chỉ vừa đủ cho đúng lúc này. B chỉ cần muốn short thêm một hợp đồng là tài khoản không còn vốn để làm theo.' },
      ],
    },
    {
      id: 'b46-ba-phien-ban',
      text: 'Bạn có một thuật toán [[quantinh|price momentum]] chạy tốt. Bạn nhân nó thành ba phiên bản chỉ khác nhau vài tham số, rồi cho cả ba chạy chung một tài khoản để tiết kiệm vốn. Điều gì dễ xảy ra nhất?',
      options: [
        { id: 'it', right: true, text: 'Tiết kiệm được rất ít vốn', why: 'Ba phiên bản dựa vào cùng một tín hiệu nên thường cùng long hoặc cùng short, hiếm khi bù cho nhau. Trong mô phỏng của bài, muốn bỏ lỡ không quá 5% tín hiệu thì ba thuật toán gần giống nhau vẫn cần vốn cho 100 trên 120 hợp đồng.' },
        { id: 'mot-phan-ba', text: 'Bớt được một phần ba vốn, như ví dụ trong sách', why: 'Trong ví dụ của sách, A đang long 20 còn B đang short 30. Nhờ hai bên ngược chiều nhau nên tài khoản mới bớt được chừng đó vốn.' },
        { id: 'hai-phan-ba', text: 'Bớt được hai phần ba vốn, vì ba bản thật ra chỉ là một', why: 'Thực tế thì ngược lại. Ba bản đứng cùng chiều nên net position lớn gấp ba một bản, và vốn cần có cũng gần gấp ba.' },
        { id: 'rui-ro', text: 'Vốn không bớt, nhưng rủi ro được chia làm ba', why: 'Rủi ro chỉ được chia nhỏ khi các thuật toán lãi và lỗ vào những lúc khác nhau. Ba bản gần giống nhau thì thường lỗ cùng một lúc.' },
      ],
    },
    {
      id: 'b46-het-von',
      text: 'Tài khoản chung vừa hết vốn. Ba thuật toán vẫn tiếp tục có [[tinhieu|tín hiệu]], lệnh bị từ chối thì hệ thống lại gửi tiếp, 50 request mỗi giây. Bạn sửa gì trước?',
      options: [
        { id: 'chan', right: true, text: 'Hết vốn thì ngừng gửi, và bỏ những tín hiệu đã trễ', why: 'Gửi lại 50 lần mỗi giây cũng không làm vốn nhiều lên. Nếu hệ thống của bạn tự chặn trước thì công ty chứng khoán không có lý do để khóa kết nối, và khi có vốn trở lại, bạn cũng không đặt lệnh theo những tín hiệu đã cũ.' },
        { id: 'nhanh', text: 'Gửi lại nhanh hơn để kịp giành chỗ khi có vốn', why: 'Vốn chỉ trống ra khi chính bạn đóng bớt vị thế, nên chẳng có ai để giành. Gửi dồn thêm chỉ làm hạn mức request hết nhanh hơn.' },
        { id: 'nap', text: 'Nạp thêm tiền để không bao giờ hết vốn', why: 'Nạp thêm thì qua được hôm nay. Tháng sau ba thuật toán lại cùng đứng về một phía, vốn lại hết và hệ thống lại gửi dồn như cũ.' },
        { id: 'tach', text: 'Tách lại thành ba tài khoản riêng', why: 'Tách ra thì các thuật toán hết phải giành vốn của nhau, đổi lại bạn phải để sẵn vốn cho cả 120 hợp đồng. Lỗi gửi dồn vẫn còn nguyên trong code.' },
      ],
    },
  ],
};
