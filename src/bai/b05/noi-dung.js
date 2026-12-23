import { banGhi, mang, nguyen, theo, trong } from '../kiem.js';
import { MAY, NHOM } from './mo-phong.js';

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 8,
  kiemPhieu: (g) => nguyen(g, 0, 7),
  kiemVan: theo({
    xep: (x) => banGhi(x, (k) => MAY.some((m) => m.id === k), (v) => trong(v, NHOM.map((n) => n.id))),
    vang: (x) => typeof x === 'boolean',
    duyet: (x) => mang(x, (y) => typeof y === 'boolean', 8),
  }),
  tom: {
    y: 'Nhiều phần mềm gắn mác thuật toán thật ra chỉ bán tự động: máy tính lo phần nhanh và chính xác, còn người vẫn là bên ra quyết định. Stock screener là dạng đơn giản nhất và hay bị đánh đồng với giao dịch thuật toán.',
    choi: 'Xếp bảy phần mềm vào bốn nhóm theo ai quyết định và ai đặt lệnh, ra ngoài hai tiếng xem chuyện gì xảy ra, rồi tự duyệt tám đề xuất mua bán.',
  },
  thuatNgu: { boloc: ['Stock screener', 'Bộ lọc cổ phiếu: bạn đưa tiêu chí, ví dụ lợi nhuận tăng ba quý liền, nó trả về danh sách mã đạt. Nó không mua bán gì.'] },
  cauHoi: [
    {
      id: 'b05-email-10-ma',
      text: 'Mỗi tối, phần mềm của bạn quét 1.600 mã rồi gửi email 10 mã đẹp nhất. Bạn muốn biến nó thành một hệ thống tự giao dịch thật sự. Nên thêm gì trước?',
      options: [
        { id: 'quet-nhanh', text: 'Quét mỗi phút một lần thay vì mỗi tối một lần', why: 'Bạn sẽ có danh sách mới mỗi phút, nhưng lần nào cũng phải tự quyết định. Đúng là nhanh hơn, có điều vẫn chưa có lệnh nào được đặt.' },
        { id: 'loc-chat', text: 'Lọc chặt hơn để mỗi tối chỉ còn đúng một mã tốt nhất', why: 'Dù chỉ còn một mã, bạn vẫn chưa biết mua bao nhiêu, mua giá nào và khi nào thì bán. Đó mới là thứ phần mềm này còn thiếu.' },
        { id: 'quy-tac', right: true, text: 'Luật mua, bán, khối lượng, rồi kết nối để gửi lệnh', why: 'Stock screener chỉ dừng ở chỗ đưa thông tin (tr. 14). Muốn tự động thì hệ thống phải biết khi nào vào, khi nào ra, mua bao nhiêu, và phải gửi được lệnh lên sàn.' },
        { id: 'nhan-tin', text: 'Đổi email thành tin nhắn để bạn thấy sớm hơn', why: 'Bạn thấy sớm hơn, nhưng vẫn là người quyết định và người đặt lệnh. Cách chia việc giữa người và máy chưa thay đổi gì.' },
      ],
    },
    {
      id: 'b05-van-giua-chung',
      text: 'Nhóm bạn định chạy [[trengiay|paper trading]] trong tám tuần và đang ở tuần thứ năm. Tuần này bị lỗ, nên một người muốn kéo [[catlo|stop-loss]] từ 3 điểm xuống 2 điểm rồi chạy tiếp cho đủ tám tuần. Bạn trả lời sao?',
      options: [
        { id: 'dem-lai', right: true, text: 'Đổi cũng được, nhưng phải tính lại tám tuần từ đầu', why: 'Mấy tuần vừa rồi là kết quả của bản 3 điểm, phần còn lại sẽ là của bản 2 điểm. Nếu gộp chung thì không bản nào có đủ tám tuần để đánh giá.' },
        { id: 'hop-le', text: 'Được, vì sách có nói tới loại hệ thống cho chỉnh tham số trong lúc chạy', why: 'Loại đó dành cho lúc vận hành, khi có chuyên gia ngồi theo dõi. Còn đang đo kết quả mà chỉnh tham số thì từ lúc đó bạn đã đo một thuật toán khác.' },
        { id: 'mot-lan', text: 'Được, miễn là chỉ đổi một lần và có ghi lại', why: 'Ghi lại là việc nên làm. Nhưng chỉ cần đổi một lần, tám tuần đã bị cắt thành hai đoạn ngắn của hai thuật toán khác nhau.' },
        { id: 'khong-bao-gio', text: 'Không, tham số đã chọn thì không bao giờ được đổi', why: 'Thuật toán yếu đi thì vẫn phải sửa. Có điều sửa xong thì bạn phải đo lại từ đầu.' },
      ],
    },
    {
      id: 'b05-cap-bam-tay',
      text: 'Mỗi khi hợp đồng VN30 đắt hơn rổ cổ phiếu VN30, bạn mua rổ và bán hợp đồng, trừ phí còn lãi 1 điểm. Bạn đặt lệnh bằng tay nên lệnh thứ hai đi sau lệnh đầu 40 giây, và cả tháng bị lỗ. Nên sửa gì trước?',
      options: [
        { id: 'cho-lech', text: 'Chỉ vào lệnh khi giá lệch gấp đôi, cho có khoản đệm', why: 'Cơ hội sẽ ít đi hẳn, mà 40 giây hở vẫn còn nguyên. Trong 40 giây đó bạn chỉ có một bên, nên lãi hay lỗ hoàn toàn tùy thị trường.' },
        { id: 'loc-them', text: 'Dùng stock screener để tìm thêm nhiều cặp lệch giá hơn', why: 'Thêm cặp là thêm số lần bị hở 40 giây. Cách làm này đang lỗ, nên làm nhiều hơn thì chỉ lỗ nhiều hơn.' },
        { id: 'ca-hai', right: true, text: 'Để hệ thống tự động gửi cả hai lệnh cùng lúc', why: 'Khoản lãi 1 điểm chỉ có khi hai lệnh khớp gần như cùng lúc. Sau 40 giây, giá có thể đã đi hơn 1 điểm và phần chênh lệch thường đã biến mất. Vì vậy theo sách, những giao dịch phải vào cả hai bên như pair trading cần có hệ thống tự động hỗ trợ (tr. 15).' },
        { id: 'kho-truoc', text: 'Đặt lệnh khó khớp trước, lệnh dễ khớp đặt sau', why: 'Thứ tự này đỡ hơn thứ tự ngược lại, nhưng hai lệnh vẫn cách nhau vài chục giây. Lãi có 1 điểm thì không chịu nổi khoảng hở đó.' },
      ],
    },
  ],
};
