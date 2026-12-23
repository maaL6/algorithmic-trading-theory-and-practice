import { mang, nguyen, theo, trong } from '../kiem.js';
import { HAN, LUAT, SO_TIN } from './mo-phong.js';

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 9,
  kiemPhieu: (g) => trong(g, ['x1', 'thang', 'bon']),
  kiemVan: theo({ tin: (x) => nguyen(x, 0, SO_TIN), han: (x) => HAN.includes(x), luat: (x) => x in LUAT, thu: (x) => mang(x, (y) => y in LUAT, 4) && new Set(x).size === x.length }),
  tom: {
    y: 'Muốn biết nguồn dữ liệu nào nhanh nhất thì cho các API chạy song song và đếm số lần mỗi API về nhất. Market making, scalping và arbitrage cần nguồn nhanh nhất, còn với các thuật toán khác, nguồn nhanh giúp giảm noise.',
    choi: 'Cho bốn nguồn dữ liệu đua nhau trong một ngày, rồi so sánh các cách chọn nguồn trong 20 ngày tiếp theo.',
  },
  thuatNgu: {
    laigiay: ['Paper profit', 'Khoản lãi chỉ có trong tính toán, tức là lãi trên giấy. Giá bạn thấy đã cũ, nên khi lệnh tới sàn thì không còn khớp được ở giá đó nữa.'],
  },
  cauHoi: [
    {
      id: 'b30-thua-xa',
      text: 'API P tới trước API Q ở 60% số tin, nhưng mỗi lần chỉ nhanh hơn 1 mili giây. Ở 40% còn lại, P tới sau Q 500 mili giây. Q thì luôn tới trong vòng 50 mili giây. Thuật toán của bạn cần tin trong vòng 100 mili giây. Bạn lấy nguồn nào làm nguồn chính?',
      options: [
        { id: 'q', right: true, text: 'Q', why: 'Q lần nào cũng tới kịp. P trễ ở 40% số tin, còn 60% số lần thắng thì chỉ nhanh hơn 1 mili giây, chẳng thay đổi được gì.' },
        { id: 'p', text: 'P, vì thắng nhiều hơn', why: 'Đếm số lần thắng thì đúng là P hơn. Nhưng P thắng có 1 mili giây mà thua tới 500 mili giây, và chính những lần thua đó làm lệnh của bạn bị trễ.' },
        { id: 'xen', text: 'Đổi qua đổi lại, mỗi ngày một nguồn', why: 'Những ngày dùng P, bạn vẫn bị trễ 40% số tin. Đổi nguồn chỉ có ích khi số đo hôm nay cho bạn biết ngày mai nguồn nào sẽ tốt hơn.' },
        { id: 'tb', text: 'P, vì tính trung bình thì hai bên gần như nhau', why: 'Thật ra hai bên cách nhau khá xa. Tính trung bình, mỗi tin P chậm hơn khoảng 199 mili giây (0,4 nhân 500, trừ 0,6 nhân 1).' },
      ],
    },
    {
      id: 'b30-hai-tuan',
      text: 'Thuật toán của bạn mỗi tháng mua bán lại [[danhmuc|danh mục]] một lần, theo giá đóng cửa. Bạn định bỏ ra hai tuần viết chương trình so tốc độ bốn nguồn để có giá sớm hơn nửa giây. Có nên làm không?',
      options: [
        { id: 'nen', text: 'Nên, vì dữ liệu nhanh thì thuật toán nào cũng có lợi', why: 'Mỗi tháng mới giao dịch một lần thì có giá sớm hơn nửa giây cũng không làm danh sách mua thay đổi. Theo sách, với những thuật toán không phải đua tốc độ, nguồn nhanh chỉ giúp giảm noise (tr. 102).' },
        { id: 'khong', right: true, text: 'Không, dùng hai tuần đó để kiểm tra lỗi dữ liệu', why: 'Chỉ cần một giá sai trong dữ liệu tháng là cả danh sách mua có thể bị lệch. Còn sớm hơn nửa giây thì chẳng thay đổi gì.' },
        { id: 'mua', text: 'Không tự viết, bỏ tiền mua luôn nguồn nhanh nhất', why: 'Bạn đỡ công viết, nhưng vẫn trả tiền cho thứ mình không dùng tới. Giá đóng cửa đứng yên từ chiều tới sáng hôm sau.' },
      ],
    },
    {
      id: 'b30-tre-am',
      text: 'Bạn đo [[dotre|latency]] bằng cách lấy giờ máy bạn nhận tin trừ đi giờ sàn ghi trên tin. Sáng nay cả cột latency đều là số âm, khoảng −40 mili giây. Chuyện gì đang xảy ra?',
      options: [
        { id: 'dong-ho', right: true, text: 'Đồng hồ hai bên lệch nhau', why: 'Tin không thể tới trước khi được gửi đi. Đồng hồ máy bạn đang chậm hơn đồng hồ của sàn ít nhất 40 mili giây, nên mọi số đo latency đều sai theo. Bạn chỉnh lại giờ máy rồi hãy đo lại.' },
        { id: 'nhanh', text: 'Hôm nay nguồn này nhanh bất thường, nên lấy làm nguồn chính', why: 'Nguồn có nhanh tới đâu thì latency cũng phải lớn hơn 0. Số âm cho thấy phép đo đang bị sai.' },
        { id: 'bo-am', text: 'Có vài tin lỗi, xóa các dòng âm rồi tính trung bình như thường', why: 'Cả cột đều âm chứ đâu chỉ vài dòng. Dòng nào dương thì cũng bị lệch đúng ngần ấy, nên trung bình vẫn sai.' },
      ],
    },
  ],
};
