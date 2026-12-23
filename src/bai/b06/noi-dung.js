import { banGhi, mang, theo, trong } from '../kiem.js';
import { CUA, IDS } from './mo-phong.js';

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 10,
  kiemPhieu: (g) => trong(g, [...IDS, 'chia']),
  kiemVan: theo({
    cua: (x) => trong(x, [...CUA, 9]),
    qd: (x) => banGhi(x, (k) => CUA.includes(Number(k)), (v) => banGhi(v, (k) => IDS.includes(k), (b) => typeof b === 'boolean')),
    nhay: (x) => x === null || trong(x, CUA), daNhay: (x) => mang(x, (y) => CUA.includes(y), 5),
  }),
  tom: {
    y: 'Một thuật toán đi qua chín bước, từ giả thuyết tới giao dịch thật. Từ bước 4 tới bước 8, mỗi bước kiểm tra một điều khác nhau, và không đạt ở đâu thì cũng quay về bước 1.',
    choi: 'Đưa bốn thuật toán đi qua các bước 4 tới 8, ở mỗi bước đọc kết quả rồi quyết định giữ hay loại, cuối cùng xem 100 triệu đồng ra sao sau một năm.',
  },
  cauHoi: [
    {
      id: 'b06-chay-lai-30',
      text: 'Thuật toán của bạn có [[sharpe|Sharpe]] 2,1 khi chạy [[trongmau|in-sample]] và 0,3 khi chạy out-of-sample. Bạn sửa tham số rồi chạy lại trên đúng phần out-of-sample đó, lần này được 1,4. Con số 1,4 nói lên điều gì?',
      options: [
        { id: 'da-qua', text: 'Thuật toán đã đạt bước 6, vì 1,4 là kết quả out-of-sample', why: 'Chỉ lần chạy đầu tiên mới là out-of-sample. Bạn đã nhìn kết quả rồi sửa theo, nên tới lần thứ hai thì phần dữ liệu đó cũng thành in-sample.' },
        { id: 'het-gia-tri', right: true, text: 'Gần như không gì cả, vì bạn đã sửa theo phần dữ liệu đó', why: 'Phần out-of-sample chỉ có giá trị khi bạn chưa sửa gì theo nó. Muốn kiểm tra lại, bạn cần dữ liệu mới: chạy paper trading, hoặc chờ thị trường có thêm phiên.' },
        { id: 'trung-binh', text: 'Sharpe thật là trung bình của 0,3 và 1,4, tức khoảng 0,85', why: 'Kết quả đầu còn khách quan, kết quả sau thì không, nên lấy trung bình cũng không ra con số khách quan. Trong hai số thì 0,3 đáng tin hơn.' },
        { id: 'may', text: 'Lần đầu được 0,3 là do xui, lần này mới đúng sức của nó', why: 'Có thể lần đầu xui thật, nhưng cách làm này không cho bạn biết điều đó. Sửa tham số thêm vài lần nữa thì con số nào cũng sẽ đẹp lên.' },
      ],
    },
    {
      id: 'b06-chia-nam-nam',
      text: 'Bạn có dữ liệu giá 5 năm, từ 2021 tới 2025, để thử một thuật toán. Bạn chia dữ liệu này thế nào?',
      options: [
        { id: 'boc', text: 'Bốc ngẫu nhiên 30% số ngày để riêng, phần còn lại đem thử', why: 'Những ngày để riêng nằm xen giữa những ngày đem thử, nên bạn đã biết giá ngay trước và ngay sau chúng. Bài kiểm tra như vậy quá dễ.' },
        { id: 'nam-cuoi', text: 'Chạy cả 5 năm cho nhiều lệnh, rồi xem riêng năm cuối có tốt không', why: 'Năm cuối đã nằm trong lần chạy mà bạn dùng để chọn tham số. Sau đó có xem riêng thì cũng không còn là kiểm tra nữa.' },
        { id: 'dau-cat', text: 'Để riêng 30% đầu, thử trên 70% sau vì gần hiện tại hơn', why: 'Như vậy là bạn sửa thuật toán theo tương lai rồi kiểm tra bằng quá khứ. Khi chạy thật thì thứ tự luôn ngược lại.' },
        { id: 'dau-thu', right: true, text: 'Thử trên 3 năm rưỡi đầu và để riêng phần còn lại', why: 'Sách hướng dẫn thử trên 70% đầu và để riêng 30% cuối (tr. 18). Chia như vậy thì thứ tự thời gian được giữ nguyên, giống hệt lúc chạy thật: bạn biết quá khứ và chưa biết phần sau.' },
      ],
    },
    {
      id: 'b06-hai-lenh-thang',
      text: 'Một thuật toán cổ phiếu tạo ra khoảng 2 lệnh mỗi tháng. Bạn muốn có đủ 300 lệnh để đánh giá ở bước 4. Bạn nên làm gì?',
      options: [
        { id: 'nhieu-ma', right: true, text: 'Chạy cùng bộ luật trên nhiều mã, vì một mã phải mất 12 năm rưỡi', why: '300 ÷ 2 = 150 tháng, tức 12 năm rưỡi. Chạy trên nhiều mã thì có thêm lệnh mà không phải nới luật. Có điều các mã thường lên xuống cùng nhau, nên 300 lệnh này vẫn không thuyết phục bằng 300 lệnh độc lập.' },
        { id: 'noi', text: 'Nới điều kiện vào lệnh cho tới khi đủ 300 lệnh', why: 'Nới ra thì đã là một bộ luật khác. Có đủ 300 lệnh của bộ luật mới cũng không cho bạn biết gì về bộ luật ban đầu.' },
        { id: 'du-24', text: 'Lấy một năm, 24 lệnh, vì thuật toán chậm thì cần ít lệnh hơn', why: 'Với 24 lệnh, chỉ cần hai ba lệnh gặp may là kết luận đã khác hẳn. Giao dịch chậm không làm cho may rủi nhỏ đi.' },
        { id: 'chep', text: 'Chạy lại cùng đoạn dữ liệu nhiều lần cho đủ 300 lệnh', why: 'Chạy lần nào cũng ra đúng những lệnh cũ. Đếm một lệnh mười lần thì nó cũng chỉ là một lệnh.' },
      ],
    },
  ],
};
