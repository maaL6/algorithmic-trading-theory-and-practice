import { banGhi, mang, nguyen, theo, trong } from '../kiem.js';
import { LUOT, SO_DONG } from './mo-phong.js';

const dong = (x) => nguyen(x, 0, SO_DONG - 1), phut = (x) => nguyen(x, 0, 15);
const khac = (x) => new Set(x).size === x.length;

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 10,
  kiemPhieu: (g) => trong(g, ['giu', 'nua', 'khong', 'lo']),
  kiemVan: theo({
    xu: (x) => banGhi(x, (k) => dong(Number(k)), (v) => trong(v, ['xoa', 'sua'])),
    them: (x) => mang(x, phut, LUOT) && khac(x),
    hoi: (x) => mang(x, dong, LUOT) && khac(x),
    may: (x) => trong(x, ['tat', 'bien', 'sd', 'tv']),
    chot: (x) => typeof x === 'boolean',
    lan: (x) => nguyen(x, 0, 9999),
  }),
  tom: {
    y: 'Chỉ vài dòng giá sai cũng đủ biến một thuật toán đang lỗ thành lãi trên backtest. Luật tự động giúp đánh dấu chỗ đáng ngờ, nhưng phải đối chiếu với nguồn khác rồi mới nên sửa hoặc xóa.',
    choi: 'Tìm lỗi trong 16 dòng giá với số lượt đối chiếu có hạn, rồi chạy hai thuật toán trên bảng bạn vừa làm sạch.',
  },
  thuatNgu: {
    nguoncoso: ['Nguồn dữ liệu cơ sở (base data source)', 'Nguồn đáng tin nhất, thường là nơi phát dữ liệu ra đầu tiên. Nguồn khác lệch với nó thì lấy số của nó.'],
    dongbang: ['Giá đóng băng (frozen price)', 'Giá trong dữ liệu đứng yên trong khi ngoài thị trường vẫn đang mua bán, thường là vì hệ thống bị quá tải.'],
  },
  cauHoi: [
    {
      id: 'b27-ba-do-lech',
      text: 'Bảng của bạn chỉ có 10 dòng, trong đó một giá bị gõ sai gấp 100 lần. Bạn viết luật: xóa những dòng cách trung bình quá 3 lần [[dolechchuan|độ lệch chuẩn]]. Luật này có bắt được dòng sai đó không?',
      options: [
        { id: 'khong', right: true, text: 'Không bao giờ, dù giá có sai tới mức nào', why: 'Giá sai kéo trung bình về phía nó và làm độ lệch chuẩn phình ra theo. Với 10 dòng, một dòng chỉ có thể cách trung bình tối đa (10 − 1) ÷ √10 = 2,85 lần độ lệch chuẩn nếu tính theo pandas, và đúng 3 lần nếu tính theo numpy. Cách nào cũng không vượt quá 3.' },
        { id: 'co', text: 'Có, sai gấp 100 lần thì luật nào cũng bắt được', why: 'Nhìn bằng mắt thì thấy ngay. Nhưng luật này đo dòng sai bằng một thước đo đã bị chính dòng sai đó kéo giãn ra.' },
        { id: 'tuy', text: 'Còn tùy, nếu chín dòng kia gần bằng nhau thì bắt được', why: 'Dù chín dòng kia có giống hệt nhau thì dòng sai cũng chỉ cách trung bình 2,85 lần độ lệch chuẩn, và đó đã là mức cao nhất. Muốn bắt được thì phải đổi cách đo, chẳng hạn dùng trung vị hoặc so với giá trần, giá sàn.' },
        { id: 'xoa-nham', text: 'Không, và nó còn xóa nhầm một dòng đúng', why: 'Vế đầu thì đúng. Nhưng chín dòng đúng đều nằm gần trung bình hơn dòng sai rất nhiều, nên luật này chẳng xóa dòng nào cả.' },
      ],
    },
    {
      id: 'b27-ngay-cong-bo',
      text: 'Báo cáo quý II của một công ty có ngày kết thúc quý là 30/6, nhưng tới 29/7 mới được công bố. Database của bạn chỉ có một cột ngày, và cột đó ghi 30/6. Khi chạy [[kiemthu|backtest]] thì chuyện gì xảy ra?',
      options: [
        { id: 'biet-truoc', right: true, text: 'Thuật toán biết lợi nhuận quý II sớm gần một tháng', why: 'Từ 30/6 tới 29/7, chưa ai ngoài công ty biết con số này. Backtest cho thuật toán dùng nó từ 1/7 thì sẽ ra khoản lãi không có thật, lỗi này gọi là look-ahead bias. Bạn phải lưu thêm ngày công bố và chỉ dùng số liệu sau ngày đó.' },
        { id: 'khong-sao', text: 'Không sao cả, vì con số lợi nhuận vẫn đúng từng đồng', why: 'Con số thì đúng, nhưng thời điểm biết con số thì sai. Với thuật toán, biết một điều đúng quá sớm cũng là dữ liệu sai.' },
        { id: 'muon', text: 'Thuật toán dùng số liệu trễ mất một tháng', why: 'Ngược lại mới đúng. Ngày ghi trong database là 30/6, sớm hơn ngày công bố, nên thuật toán được dùng con số này trước tất cả mọi người.' },
      ],
    },
    {
      id: 'b27-tai-lai',
      text: 'Tháng trước bạn tải lịch sử giá của một cổ phiếu, giá ngày 5/3 là 60.000 đồng. Hôm nay tải lại, cũng ngày đó lại là 30.000 đồng. Cả hai file đều không báo lỗi gì. Bạn làm gì?',
      options: [
        { id: 'quyen', right: true, text: 'Tra xem mã này có chia tách cổ phiếu không, rồi chỉ dùng một file', why: 'Khi công ty tách một cổ phiếu thành hai, nhiều nguồn sẽ tính lại toàn bộ giá cũ để so được với giá mới. Cả hai file đều đúng theo cách của nó. Nếu ghép nửa file này với nửa file kia, bạn sẽ tạo ra một cú sập 50% không có thật.' },
        { id: 'moi', text: 'Giữ file cũ, chỉ chép thêm những ngày mới từ file hôm nay', why: 'Ở chỗ nối sẽ có một ngày giá rơi 50%, và thuật toán mean reversion sẽ lao vào mua. Lỗi này rất khó thấy, vì xem riêng từng file thì file nào cũng sạch.' },
        { id: 'trung-binh', text: 'Lấy trung bình của hai file, tức là 45.000 đồng', why: 'Chưa từng có ai mua bán ở giá 45.000 đồng. Lấy trung bình chỉ hợp lý khi hai nguồn cùng đo một thứ và chỉ lệch nhau chút ít.' },
        { id: 'xoa', text: 'Xóa ngày 5/3 khỏi cả hai file cho chắc', why: 'Mọi ngày trước hôm chia tách đều được tính lại như vậy, không riêng gì ngày 5/3. Xóa một ngày thì các ngày khác vẫn chênh nhau gấp đôi.' },
      ],
    },
  ],
};
