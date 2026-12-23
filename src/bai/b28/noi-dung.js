import { mang, nguyen, theo, trong } from '../kiem.js';
import { HAN } from './mo-phong.js';

const muc = (x) => nguyen(x, 0, HAN.length - 1);

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 8,
  kiemPhieu: (g) => trong(g, ['nua', 'muoi', 'phut', 'ngay']),
  kiemVan: theo({ thu: (x) => mang(x, muc, HAN.length) && new Set(x).size === x.length, nay: muc, hai: (x) => typeof x === 'boolean' }),
  tom: {
    y: 'Cache luôn trả lời ngay, kể cả khi giá nó giữ đã cũ, nên mỗi giá phải có TTL. Khi chọn nguồn dữ liệu thì xem latency và coverage.',
    choi: 'Chỉnh TTL của giá trong cache qua một buổi sáng bị đứt mạng hai lần, rồi xem nguồn dự phòng có giúp được gì không.',
  },
  thuatNgu: {
    bonhotam: ['Cache', 'Bộ nhớ tạm, tức là chỗ giữ dữ liệu ngay trong RAM để đọc thật nhanh, ví dụ Redis. Cache vẫn trả lời kể cả khi dữ liệu nó giữ đã cũ.'],
    hansudung: ['TTL', 'Viết tắt của time to live, tức là hạn sử dụng. Quá số giây này, dữ liệu trong cache bị coi là hết hạn và không được dùng để ra quyết định nữa.'],
    dophu: ['Coverage', 'Độ phủ: phần dữ liệu ghi được so với dữ liệu có thật. Phiên dài 100 phút mà ghi được 90 phút thì coverage là 90%. Sách còn gọi là độ hoàn chỉnh.'],
  },
  cauHoi: [
    {
      id: 'b28-lo-hong',
      text: 'Nguồn X bị mất 24 phút dữ liệu, rải rác trong cả ngày. Nguồn Y cũng mất 24 phút, nhưng đúng vào 24 phút cuối. Cả hai cùng có [[dophu|coverage]] 93,33%. Thuật toán của bạn cứ cuối ngày là đóng hết [[vithe|vị thế]]. Bạn chọn nguồn nào?',
      options: [
        { id: 'x', right: true, text: 'Nguồn X, vì các chỗ thiếu nằm rải rác', why: 'Mất một phút rồi có lại thì thuật toán chờ được. Còn nguồn Y mất trắng đúng đoạn bạn phải đóng hết vị thế, nên thuật toán sẽ phải đặt lệnh mà không biết giá.' },
        { id: 'nhu-nhau', text: 'Nguồn nào cũng được, vì coverage bằng nhau', why: 'Coverage là con số chung cho cả ngày, nên nó không cho biết dữ liệu thiếu ở đoạn nào. Mà thiếu ở đoạn nào mới quyết định bạn có mất tiền hay không.' },
        { id: 'y', text: 'Nguồn Y, vì chỉ thiếu một đoạn nên dễ bù hơn', why: 'Nếu bù để chạy backtest thì đúng là dễ hơn. Nhưng lúc đang chạy thật, 24 phút cuối đó không có giá nào để bù vào.' },
      ],
    },
    {
      id: 'b28-dau-ra',
      text: 'Tháng trước thuật toán bị lỗ dù [[tinhieu|tín hiệu]] trông vẫn đúng. Bạn nghi là lệnh khớp quá trễ so với lúc có tín hiệu. Để biết chắc, bạn cần mở dữ liệu nào?',
      options: [
        { id: 'nhat-ky', right: true, text: 'Log của thuật toán: giờ có tín hiệu, giờ gửi lệnh, giờ khớp', why: 'Chỉ có thuật toán mới biết nó ra tín hiệu lúc nào. Đây là dữ liệu đầu ra (tr. 96). Nếu hôm nay không ghi lại thì tháng sau không ai dựng lại được.' },
        { id: 'gia', text: 'Giá từng giây của cả tháng, mua lại từ bên cung cấp dữ liệu', why: 'Dữ liệu giá cho biết thị trường đi thế nào, nhưng không cho biết thuật toán của bạn đã tính ra tín hiệu gì lúc 10:04:07.' },
        { id: 'redis', text: 'Cache trên máy chủ, nơi giữ mọi dữ liệu mới nhất', why: 'Cache chỉ giữ dữ liệu đang dùng, hết hạn là xóa. Dữ liệu của tháng trước đã mất từ lâu rồi.' },
        { id: 'sao-ke', text: 'Danh sách lệnh khớp do công ty chứng khoán gửi', why: 'Ở đó có giờ khớp nhưng không có giờ ra tín hiệu. Thiếu một trong hai mốc thì không tính được lệnh khớp trễ bao lâu.' },
      ],
    },
    {
      id: 'b28-dinh-nghia',
      text: 'Nhóm bạn tranh luận cả buổi xem nên lưu giá bằng Redis hay PostgreSQL. Trong lúc đó, một người ghi giá khớp gần nhất vào cột “gia”, còn người khác lại ghi giá [[giacho|bid]] cũng vào cột “gia”. Việc nào phải làm trước?',
      options: [
        { id: 'nghia', right: true, text: 'Thống nhất cột “gia” nghĩa là gì', why: 'Hai người đang lưu hai thứ khác nhau dưới cùng một tên. Dùng database nào thì sự lẫn lộn này vẫn còn nguyên. Theo sách, phải xác định lưu cái gì trước khi chọn lưu bằng gì (tr. 97).' },
        { id: 'kho', text: 'Chọn công nghệ lưu trữ, vì sau này đổi sẽ tốn công nhất', why: 'Đổi sang database khác là việc chép dữ liệu, mệt nhưng vẫn làm được. Còn hai loại giá đã trộn chung một cột thì không tách lại được nữa.' },
        { id: 'ca-hai', text: 'Dùng cả hai, mỗi người ghi vào một nơi', why: 'Giờ bạn có hai nơi lưu với hai nghĩa khác nhau, và thuật toán đọc nơi nào thì ra kết quả theo nơi đó. Lẫn lộn cũ vẫn còn nguyên.' },
      ],
    },
  ],
};
