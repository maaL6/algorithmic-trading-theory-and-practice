import { banGhi, mang, nguyen, theo, trong } from '../kiem.js';
import { MA_GOI, MA_TT } from './mo-phong.js';

const maTT = (k) => trong(k, MA_TT), gio = (x) => mang(x, (g) => trong(g, MA_GOI), 9) && new Set(x).size === x.length;

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 8,
  kiemPhieu: (g) => trong(g, ['mot', 'ba', 'sau', 'chin']),
  kiemVan: theo({ dang: maTT, gio: (x) => banGhi(x, maTT, gio), chay: (x) => banGhi(x, maTT, gio), lan: (x) => nguyen(x, 0, 9999) }),
  tom: {
    y: 'Đọc kỹ luật của một thuật toán là biết nó cần dữ liệu gì, thường ít hơn bạn nghĩ nhiều. Thiếu dữ liệu mà thuật toán vẫn chạy thì nguy hiểm hơn là nó dừng hẳn.',
    choi: 'Dùng số điểm có hạn để mua dữ liệu cho ba thuật toán, cho chạy thử một ngày rồi xem chúng thiếu gì và thừa gì.',
  },
  cauHoi: [
    {
      id: 'b26-chuyen-san',
      text: 'Thuật toán của bạn chỉ xét những mã có cột sàn ghi HOSE, và cần giá của 50 [[phien|phiên]] gần nhất để tính trung bình. Sáng 28/12/2026, cổ phiếu trên [[sangiaodich|HNX]] chuyển sang HOSE. Với các mã vừa chuyển sang, thuật toán báo “chưa có lịch sử giá”. Bạn sửa thế nào?',
      options: [
        { id: 'noi', right: true, text: 'Nối tiếp giá cũ theo mã, và lưu mã ở sàn nào theo từng ngày', why: 'Mã chỉ đổi nơi niêm yết nên giá cũ vẫn dùng được. Còn cột sàn phải ghi theo ngày: trước 28/12 là HNX, từ 28/12 là HOSE.' },
        { id: 'ghi-de', text: 'Đổi cột sàn của tất cả ngày cũ thành HOSE cho đồng nhất', why: 'Làm vậy là bạn ghi sai quá khứ. Trên HNX giá được tăng giảm tới 10% một ngày, còn trên HOSE chỉ 7%. Sửa xong, những ngày cũ tăng 9% sẽ trông như dữ liệu lỗi.' },
        { id: 'cho', text: 'Tạm bỏ các mã này, chờ có đủ 50 phiên trên HOSE', why: 'Bạn sẽ bỏ lỡ cả một nhóm mã trong hơn hai tháng, dù giá cũ của chúng vẫn nằm sẵn trong database. Thứ còn thiếu chỉ là một câu lệnh nối dữ liệu.' },
        { id: 'san', text: 'Bỏ hẳn cột sàn, vì từ giờ chỉ còn một sàn', why: 'UPCoM và phái sinh vẫn ở HNX. Hơn nữa, khi chạy backtest bạn vẫn cần biết ngày đó mã nằm ở sàn nào thì mới áp đúng giá trần, giá sàn.' },
      ],
    },
    {
      id: 'b26-doanh-thu',
      text: 'Bộ [[baocaotaichinh|báo cáo tài chính]] bạn mua có cột “doanh thu” cho cả ngân hàng lẫn công ty thép. Bạn định xếp hạng 100 công ty theo doanh thu chia cho [[vonhoa|vốn hóa]]. Trước hết bạn nên làm gì?',
      options: [
        { id: 'quy-doi', right: true, text: 'Tìm một chỉ tiêu có cùng ý nghĩa ở cả hai ngành', why: 'Ngân hàng, chứng khoán và bảo hiểm có mẫu báo cáo riêng (tr. 89). Phải đưa về một chỉ tiêu chung, ví dụ lợi nhuận sau thuế, rồi mới xếp hạng chung được.' },
        { id: 'xep', text: 'Xếp hạng luôn, vì cùng tính bằng tỷ đồng thì so được', why: 'Cùng đơn vị chưa chắc đã cùng ý nghĩa. Công ty thép ghi tiền bán thép, còn ngân hàng ghi tiền lãi cho vay. Các ngân hàng sẽ dồn hết về một đầu bảng chỉ vì cách ghi sổ, chẳng liên quan gì tới đắt hay rẻ.' },
        { id: 'bo', text: 'Loại hết ngân hàng ra cho dữ liệu đồng nhất', why: 'Ngân hàng chiếm một phần rất lớn của thị trường. Loại hết đi thì danh sách không còn đúng là 100 công ty bạn định xét, mà lý do chỉ là một cột chưa được quy đổi.' },
      ],
    },
    {
      id: 'b26-khoi-ngoai',
      text: 'Một thuật toán mở vị thế rồi đóng trong vòng 5 phút trên hợp đồng tương lai VN30. Bản tổng kết tối qua cho biết [[khoingoai|khối ngoại]] [[muarong|mua ròng]] 300 tỷ. Bạn có thêm con số này vào điều kiện mua của hôm nay không?',
      options: [
        { id: 'khong', right: true, text: 'Không, vì con số này đứng yên cả ngày còn thuật toán thì quyết định từng 5 phút', why: 'Con số mỗi tối mới đổi một lần thì không giúp bạn phân biệt 9:05 với 14:00. Sách cũng cho rằng dữ liệu khối ngoại có ích khi đầu tư dài hạn, còn ngắn hạn thì ít giá trị (tr. 89).' },
        { id: 'co', text: 'Có, vì khối ngoại nhiều tiền, nhiều chuyên gia, cứ đi theo họ', why: 'Có thể họ đúng, nhưng là đúng cho vài tháng tới, còn lệnh của bạn chỉ kéo dài 5 phút. Khung thời gian lệch nhau như vậy thì thông tin tốt cũng không dùng được.' },
        { id: 'gap-doi', text: 'Có, nhưng chỉ dùng nó để tăng gấp đôi số hợp đồng khi mua', why: 'Như vậy vẫn là để con số tối qua quyết định số tiền hôm nay, lại còn nhân đôi rủi ro. Muốn dùng thì hãy viết thành một giả thuyết riêng rồi chạy backtest.' },
        { id: 'xoa', text: 'Không, và xóa luôn dữ liệu khối ngoại khỏi database', why: 'Nếu bạn chỉ chạy đúng một thuật toán này thì xóa cũng được. Nhưng dữ liệu này có thể cần cho một giả thuyết giữ cổ phiếu nhiều tháng, nên cứ cất lại thì hơn.' },
      ],
    },
  ],
};
