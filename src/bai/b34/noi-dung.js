import { mang, nguyen, theo, trong } from '../kiem.js';

const o = (x) => nguyen(x, 0, 174);
export const THUOC_CHON = ['lai', 'tyle', 'sut', 'chua'];

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 10,
  kiemPhieu: (g) => trong(g, THUOC_CHON),
  kiemVan: theo({
    mo: (x) => mang(x, o, 31) && new Set(x).size === x.length,
    duong: (x) => mang(x, o, 40),
    o: (x) => x === null || o(x),
    thuoc: (x) => trong(x, ['lai', 'tyle', 'sut']),
    tc: (x) => trong(x, ['lai', 'tyle', 'sut']),
    doi: (x) => nguyen(x, 0, 9999),
    chot: o,
    dem: (x) => trong(x, ['dinh', 'sach', 'vung', 'minh']),
  }),
  tom: {
    y: 'Optimization là tìm bộ tham số tốt nhất theo một objective function cân bằng cả lãi lẫn rủi ro. Grid search thử hết mọi bộ, còn priority parameter search và hill climbing nhanh hơn nhưng có thể bỏ lỡ bộ tốt nhất.',
    choi: 'Dùng 31 lượt backtest để tìm trong bảng 175 cặp tham số: mở từng ô, quét hàng, quét cột hoặc hill climbing, rồi chốt một cặp.',
  },
  thuatNgu: {
    leodoi: ['Hill climbing', 'Bắt đầu từ một bộ tham số, thử các bộ ngay bên cạnh rồi bước sang bộ tốt nhất trong đó. Khi xung quanh không còn bộ nào tốt hơn thì dừng.'],
  },
  cauHoi: [
    {
      id: 'b34-ato-atc',
      text: 'Hôm qua hợp đồng VN30 đóng cửa ở 1.200 điểm. Thuật toán dự đoán hôm nay sẽ đóng cửa ở 1.164, tức giảm 3%, nên [[vitheban|short]] lúc mở cửa rồi đóng vị thế lúc cuối phiên. Giá mở cửa là 1.150, còn giá đóng cửa đúng bằng 1.164. Một hợp đồng lãi hay lỗ bao nhiêu?',
      options: [
        { id: 'lai-36', text: 'Lãi 36 điểm, vì đoán đúng cả chiều lẫn mức giảm', why: '36 điểm là tính từ giá đóng cửa hôm qua, mức giá mà bạn không hề giao dịch. Bạn short ở 1.150, lúc giá đã rơi quá mức dự đoán.' },
        { id: 'lo-14', right: true, text: 'Lỗ 14 điểm, tức 1,4 triệu đồng', why: 'Short ở 1.150 rồi mua lại ở 1.164 là lỗ 14 điểm, mỗi điểm 100.000 đồng. Sách viết rằng nếu dự đoán đúng thì thuật toán có lời (tr. 123), nhưng thật ra lãi lỗ chỉ tính từ giá mở cửa tới giá đóng cửa. Web đã ghi chỗ này ở trang Đính chính.' },
        { id: 'hoa', text: 'Hòa vốn, vì giá về đúng mức đã dự đoán', why: 'Giá về đúng mức đó chỉ cho thấy dự đoán chính xác. Còn lãi lỗ thì tính từ giá bạn vào tới giá bạn ra, và hai giá này cách nhau 14 điểm.' },
      ],
    },
    {
      id: 'b34-tham-so-thu-ba',
      text: 'Bảng tham số của bạn đang có 25 giá trị N và 7 giá trị α. Đồng nghiệp muốn thêm một tham số thứ ba có 10 giá trị. Mỗi lần backtest mất 2 phút và bạn có một đêm 10 tiếng. Bạn làm thế nào?',
      options: [
        { id: 'luoi', text: 'Vẫn chạy grid search hết mọi bộ, thêm một tham số chắc chỉ lâu hơn một chút', why: 'Số bộ nhân lên chứ không cộng thêm: 25 × 7 × 10 = 1.750 lần, mỗi lần 2 phút là hơn 58 tiếng, trong khi một đêm chỉ chạy được 300 lần.' },
        { id: 'uu-tien', right: true, text: 'Quét từng tham số một, rồi tìm kỹ hơn quanh chỗ tốt', why: 'Quét từng tham số chỉ tốn 25 + 7 + 10 − 2 = 40 lần, chưa tới 1 tiếng rưỡi. Thời gian còn lại trong đêm đủ để thử các bộ xung quanh. Đổi lại, có thể bạn sẽ bỏ lỡ một đỉnh ở xa.' },
        { id: 'ky', text: 'Thuê thêm máy chạy đủ 1.750 bộ, vì thử càng nhiều thì bộ đứng đầu càng đáng tin', why: 'Thử càng nhiều bộ trên cùng một đoạn dữ liệu thì bộ đứng đầu càng dễ là bộ gặp may. Thử nhiều không làm nó đáng tin hơn.' },
        { id: 'bo-2', text: 'Bỏ N và α, chỉ tối ưu tham số thứ ba cho nhẹ', why: 'Làm vậy là bỏ đi hai tham số đang quyết định thuật toán chỉ vì chúng tốn thời gian chạy. Bạn nên bắt đầu từ tham số có ảnh hưởng lớn nhất, còn tham số mới thêm thì chưa biết có ảnh hưởng gì.' },
      ],
    },
    {
      id: 'b34-co-gian',
      text: 'Ngưỡng α = 0,2% chạy ổn khi VN30 dao động khoảng 0,8% mỗi ngày. Tháng này mỗi ngày dao động tới 2,4% và số lệnh tăng vọt. Cách sửa nào sang tháng sau vẫn còn dùng được?',
      options: [
        { id: 'tay', text: 'Nâng α lên 0,6% cho tháng này, khi nào thị trường êm lại thì hạ xuống', why: 'Con số 0,6% hợp với tháng này, nhưng tháng sau lại phải có người ngồi đoán. Cách này cũng không backtest được, vì không có luật nào ghi khi nào thì nâng, khi nào thì hạ.' },
        { id: 'tat', text: 'Dừng thuật toán, chờ thị trường êm rồi chạy lại', why: 'Chưa có luật nào nói thế nào là êm, nên chạy lại lúc nào cũng là theo cảm tính. Bạn còn bỏ mất đúng giai đoạn cho nhiều dữ liệu mới nhất.' },
        { id: 'ty-le', right: true, text: 'Đặt α bằng một phần tư mức dao động của mấy ngày gần đây', why: '0,2 ÷ 0,8 = một phần tư, nên khi mức dao động là 2,4% thì α tự lên 0,6%. Một luật như vậy backtest được trên cả giai đoạn êm lẫn giai đoạn biến động mạnh. Đây là bước đầu tiên khi tối ưu theo sách (tr. 121–122).' },
      ],
    },
  ],
};
