import { mang, nguyen, theo, trong } from '../kiem.js';
import { CO_N, CO_TP, KIEU, MOI_BO, TRUC, VIEC } from './mo-phong.js';

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 10,
  kiemPhieu: (g) => trong(g, ['bon', 'nam', 'muoi', 'khong']),
  kiemVan: theo({
    kieu: (x) => trong(x, KIEU), n: (x) => trong(x, CO_N), tp: (x) => trong(x, CO_TP), lan: (x) => mang(x, (b) => trong(b, MOI_BO), MOI_BO.length),
    truc: (x) => mang(x, (v) => typeof v === 'string' && Object.hasOwn(VIEC, v), TRUC.length), xem: (x) => nguyen(x, 0, TRUC.length), vao: (x) => x === true,
  }),
  tom: {
    y: 'Cộng chi phí vào take-profit chưa đủ để hết lỗ, vì lần thua cũng tốn chi phí. Khi thuật toán đang chạy, bạn chỉ can thiệp nếu log dừng hoặc không khớp với tài khoản, và phải dừng hệ thống trước rồi mới tự đóng vị thế.',
    choi: 'Tìm một bộ tham số có lãi cho thuật toán SMA, rồi giám sát hệ thống trong một ngày với năm tình huống.',
  },
  cauHoi: [
    {
      id: 'b64-bu-phi',
      text: 'Một thuật toán khác luôn thắng đúng một nửa số round trip, dù bạn đặt [[chotloi|take-profit]] gần hay xa hơn một chút. [[catlo|Stop-loss]] là 5 điểm, phí và [[truotgia|slippage]] là 0,5 điểm mỗi round trip. Take-profit ít nhất phải là bao nhiêu thì mới hòa vốn?',
      options: [
        { id: 'sau', right: true, text: '6 điểm', why: 'Thắng thì được 6 − 0,5 = 5,5 điểm, thua thì mất 5 + 0,5 = 5,5 điểm, vậy là hai bên bằng nhau. Bạn phải bù chi phí hai lần, vì lần thua cũng tốn phí. Còn giả định “vẫn thắng một nửa” thì bạn phải tự kiểm tra.' },
        { id: 'nam-ruoi', text: '5,5 điểm, tức là stop-loss cộng chi phí', why: 'Đúng là khi thắng bạn được trọn 5 điểm. Nhưng khi thua bạn mất 5,5 điểm, nên nếu thắng một nửa thì trung bình mỗi round trip vẫn lỗ 0,25 điểm.' },
        { id: 'nam', text: '5 điểm, vì số lần thắng và thua bằng nhau', why: 'Trước phí thì hòa. Sau phí, bạn thắng được 4,5 điểm còn thua mất 5,5 điểm, nên trung bình mỗi round trip lỗ đúng 0,5 điểm phí.' },
        { id: 'muoi', text: '10 điểm, gấp đôi stop-loss cho chắc', why: 'Mức này dư sức hòa nếu bạn vẫn thắng một nửa. Nhưng câu hỏi là ít nhất bao nhiêu, và take-profit càng xa thì càng khó giữ được win rate như cũ.' },
      ],
    },
    {
      id: 'b64-roi-ban',
      text: 'Thuật toán đang long 1 hợp đồng và lãi 1 điểm. Log khớp với tài khoản, không có lệnh chờ. Bạn phải ra ngoài hai tiếng và không muốn để lại vị thế nào. Bạn làm theo thứ tự nào?',
      options: [
        { id: 'dung-truoc', right: true, text: 'Dừng hệ thống, kiểm tra lại lệnh chờ, rồi tự đóng vị thế', why: 'Khi hệ thống đã dừng thì không còn chương trình nào gửi lệnh song song với bạn nữa. Bạn vẫn cần kiểm tra lại lệnh chờ, vì thuật toán có thể vừa gửi một lệnh ngay trước khi dừng.' },
        { id: 'tay-truoc', text: 'Tự đóng vị thế trước cho nhanh, rồi mới dừng hệ thống', why: 'Chỉ chênh vài giây, nhưng trong vài giây đó thuật toán vẫn tưởng mình còn vị thế và có thể gửi lệnh đóng. Khi đó bạn ra khỏi nhà với một hợp đồng thừa.' },
        { id: 'chi-tay', text: 'Tự đóng vị thế, để hệ thống chạy tiếp cho đủ dữ liệu', why: 'Thuật toán không biết bạn vừa đóng. Nó tiếp tục theo dõi một vị thế không còn nữa, và giá chạm stop-loss hay take-profit là nó gửi lệnh, đúng vào hai tiếng không có ai nhìn.' },
        { id: 'doi-so', text: 'Sửa TAKE_PROFIT_THRESHOLD trong file config xuống 1 rồi lưu lại', why: 'Hệ thống đang chạy vẫn dùng con số cũ cho tới khi bạn khởi động lại. Bạn lưu file xong thì vị thế vẫn y nguyên.' },
      ],
    },
    {
      id: 'b64-bo-khung-gio',
      text: 'Bạn xem log của 20 ngày và thấy thuật toán lỗ nặng nhất trong khung 10 đến 11 giờ. Một cộng sự muốn từ mai không cho thuật toán chạy trong khung đó nữa. Bạn nói gì?',
      options: [
        { id: 'thu', right: true, text: 'Đó mới chỉ là phỏng đoán, mình thử trên những ngày khác đã', why: 'Khi chia ngày ra thành nhiều khung giờ thì lúc nào cũng có một khung tệ nhất, kể cả khi các khung thật ra như nhau. Nếu khung đó vẫn tệ ở những ngày bạn chưa xem thì mới đáng bỏ.' },
        { id: 'bo', text: 'Bỏ luôn, vì sách cũng khuyên tránh lúc giá đi ngang', why: 'Sách lấy đúng ví dụ 10 đến 11 giờ (tr. 257), nhưng nói rõ đó là giả định. Lời khuyên hay vẫn cần số liệu của chính bạn, mà 20 ngày thì còn quá ít.' },
        { id: 'nguoc', text: 'Giữ khung đó nhưng đảo tín hiệu, đang lỗ nặng sẽ thành lãi', why: 'Bạn không đảo được phí: long hay short thì mỗi round trip cũng tốn 1 điểm. Và nếu khung đó lỗ chỉ vì may rủi thì đảo tín hiệu lại cũng chỉ là may rủi.' },
        { id: 'tang', text: 'Bỏ khung đó và tăng số hợp đồng ở khung lãi nhất', why: 'Khung lãi nhất cũng được chọn sau khi đã biết kết quả, nên phần lớn khoản lãi đó có thể là do may. Tăng số hợp đồng lúc này là đặt thêm tiền vào phần may mắn.' },
      ],
    },
  ],
};
