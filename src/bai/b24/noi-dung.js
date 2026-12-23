import { mang, nguyen, theo, trong } from '../kiem.js';
import { E_BOT, PHIEN, SO_MO } from './mo-phong.js';

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 9,
  kiemPhieu: (g) => trong(g, ['ban', 'nua', 'cho', 'mua']),
  // hd: ba quyết định sau khi đoán. q, e: xác suất tin thật và mức đã rơi lúc khớp. thay: đã chốt đúng ngưỡng bán ngay cho mức rơi nào.
  // doan: đoán 20 phiên mới. n: đang xem cuộc thi bao nhiêu mô hình.
  kiemVan: theo({
    hd: (x) => typeof x === 'string' && /^[gd]{0,3}$/.test(x), q: (x) => nguyen(x, 0, 100), e: (x) => trong(x, E_BOT),
    thay: (x) => mang(x, (k) => trong(k, E_BOT), 3), doan: (x) => nguyen(x, 0, PHIEN), n: (x) => trong(x, SO_MO),
  }),
  tom: {
    y: 'Ảnh vệ tinh, đọc tin tự động và machine learning nghe đều hấp dẫn, nhưng dữ liệu phải đáng tin và báo trước được điều giá chưa phản ánh thì mới có ích. Một kết quả đẹp cũng có thể chỉ là lần may nhất trong rất nhiều lần thử.',
    choi: 'Quyết định cho bot từng bước khi có một tin giật gân, tìm mức tin chắc đủ để bán ngay, rồi xét một mô hình AI đang được chào bán.',
  },
  thuatNgu: {
    thaythe: ['Alternative data', 'Thông tin nằm ngoài giá và báo cáo tài chính, như ảnh vệ tinh hay bài đăng trên mạng xã hội, dùng để đoán trước số liệu chính thức. Sách không dùng tên gọi này.'],
    camtinh: ['Sentiment strategy', 'Cho thuật toán đọc tin tức và mạng xã hội, chấm điểm xem đám đông đang lạc quan hay lo sợ, rồi mua bán theo điểm đó. Sách gọi là chiến lược cảm tính.'],
    hocmay: ['Machine learning', 'Để mô hình tự tìm quy luật từ dữ liệu quá khứ thay vì người viết sẵn quy luật, tiếng Việt gọi là học máy.'],
  },
  cauHoi: [
    {
      id: 'b24-bai-xe',
      text: 'Bạn mua ảnh vệ tinh và đếm được số xe ở bãi đỗ của một chuỗi siêu thị tăng 20% so với quý trước. Trước khi mua cổ phiếu, bạn cần biết thêm điều gì?',
      options: [
        { id: 'gia', right: true, text: 'Ở các quý trước, xe đông lên thì sau đó giá có tăng không', why: 'Con số này chỉ có ích nếu trong quá khứ nó từng báo trước một điều mà giá chưa phản ánh. Nếu nhiều người cùng mua bộ ảnh này thì giá đã tăng từ trước rồi. Ngoài ra, quý giáp Tết thì bãi xe lúc nào cũng đông.' },
        { id: 'them', text: 'Đếm thêm vài chục bãi nữa để con số chính xác hơn', why: 'Đếm kỹ hơn thì bạn biết rõ hơn về số xe, nhưng vẫn chưa biết xe tăng thì mua cổ phiếu có lãi hay không.' },
        { id: 'net', text: 'Ảnh có đủ nét để đọc được biển số xe không', why: 'Bạn chỉ cần đếm xe nên không cần biển số. Độ nét của ảnh cũng không cho biết gì về giá cổ phiếu.' },
        { id: 'khong', text: 'Không cần gì thêm, ảnh là dữ liệu thật nên cứ mua', why: 'Ảnh thật, xe cũng thật, nhưng cổ phiếu vẫn có thể giảm, vì siêu thị có thể đang bán lỗ để kéo khách, hoặc giá đã phản ánh chuyện này từ trước.' },
      ],
    },
    {
      id: 'b24-mot-tai-khoan',
      text: 'Bot của bạn tự bán khi tài khoản đã xác minh của một hãng tin lớn đăng từ “nổ” hoặc “chiến tranh”. Đồng nghiệp bảo vậy là an toàn, vì tài khoản đã xác minh. Bạn sửa gì trước?',
      options: [
        { id: 'haiNguon', right: true, text: 'Mới có một nguồn thì chỉ cho bán khối lượng nhỏ', why: 'Tài khoản năm 2013 cũng là tài khoản thật của hãng tin, chỉ có người viết là kẻ khác. Nếu chỉ bán khối lượng nhỏ thì lỡ sai cũng không quá đắt. Khi có nguồn độc lập thứ hai xác nhận, bot mới bán phần còn lại.' },
        { id: 'tu', text: 'Thêm vài trăm từ khóa để không sót tin xấu nào', why: 'Càng nhiều từ khóa thì bot càng dễ bị kích hoạt, còn tin giả thì vẫn lọt qua y như cũ.' },
        { id: 'nhanh', text: 'Thuê máy chủ đặt gần sàn giao dịch để bán sớm hơn', why: 'Bán sớm hơn thì mỗi lần gặp tin giả bạn mất ít hơn, nhưng bot vẫn tin tuyệt đối vào một dòng chữ.' },
        { id: 'thoi', text: 'Không phải sửa, tài khoản đã xác minh là đủ chắc', why: 'Dấu xác minh cho biết tài khoản là của ai, chứ không cho biết lúc này ai đang gõ phím.' },
      ],
    },
    {
      id: 'b24-soi-vet-nut',
      text: 'Một người bạn dùng [[hocmay|machine learning]] cho nhà máy: soi ảnh sản phẩm mới để tìm vết nứt, đúng 99%. Cô ấy dùng đúng cách đó để đoán giá cổ phiếu ngày mai tăng hay giảm. Mô hình học 10 năm giá, và trên chính 10 năm đó nó đoán đúng 97%. Bạn nghĩ sao?',
      options: [
        { id: 'thuoc', right: true, text: 'Đáng ngờ, chắc nó đã học thuộc 10 năm đó', why: 'Vết nứt thì năm nào trông cũng giống nhau nên học được. Còn giá từng ngày phần lớn là noise, nên muốn đúng tới 97% thì gần như chỉ có cách nhớ lại quá khứ. Phải cho nó đoán những ngày chưa học thì mới biết.' },
        { id: 'mung', text: 'Đáng mừng, 97% gần bằng kết quả ở nhà máy', why: 'Hai con số này không so với nhau được: 99% đo trên ảnh mới, còn 97% đo trên đúng phần dữ liệu mô hình đã học.' },
        { id: 'to', text: 'Cần một mô hình lớn hơn để lên được 99%', why: 'Mô hình càng lớn thì càng dễ nhớ từng ngày đã qua. Kết quả trên phần đã học sẽ đẹp thêm, còn ngày mai thì nó vẫn đoán mò.' },
        { id: 'phut', text: 'Đổi sang giá từng phút, dữ liệu nhiều hơn thì hết noise', why: 'Giá từng phút cũng mang theo noise, nên mô hình chỉ có thêm thứ để học thuộc. Việc cần làm trước là thử nó trên những ngày nó chưa thấy.' },
      ],
    },
  ],
};
