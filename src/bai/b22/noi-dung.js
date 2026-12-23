import { nguyen, theo, trong } from '../kiem.js';
import { CA_E, bangHop } from './mo-phong.js';

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 10,
  kiemPhieu: (g) => trong(g, ['khong', 'it', 'vot', 'giam']),
  // e: tình huống đang xem. ma: nháp code Python. dat: đã đạt mọi test. cua: tỷ trọng do hàm của người học tính ra trong bốn tình huống.
  kiemVan: theo({ e: (x) => trong(x, CA_E), ma: (x) => typeof x === 'string' && x.length <= 8000, dat: (x) => x === true, truot: (x) => nguyen(x, 1, 3), cua: bangHop }),
  tom: {
    y: 'Smart beta chia tiền cho cổ phiếu theo một factor như P/E thay vì theo vốn hóa. Hàm chia tiền phải chịu được cả những con số bất thường, chẳng hạn P/E âm của một công ty đang lỗ.',
    choi: 'Xem một hàm Python chia lại một tỷ đồng khi một công ty báo lãi giảm mạnh, rồi sửa hàm đó cho tới khi đạt cả sáu test.',
  },
  cauHoi: [
    {
      id: 'b22-ban-dat',
      text: 'Hàm của bạn xếp hạng 300 mã theo [[pe|P/E]], và đứng đầu là một công ty có P/E bằng 2. Mở báo cáo tài chính ra, bạn thấy năm ngoái họ bán một khu đất nên lãi gấp năm lần mọi năm. Trước khi mua, bạn nên làm gì?',
      options: [
        { id: 'bo-bat-thuong', right: true, text: 'Tính lại P/E sau khi bỏ khoản lãi từ bán đất', why: 'Khu đất chỉ bán được một lần. Bỏ khoản đó ra thì lãi còn một phần năm, P/E thành 10, và công ty không còn đứng đầu danh sách nữa.' },
        { id: 'rot', text: 'Mua mã này nhiều nhất, vì hàm xếp nó rẻ nhất', why: 'Hàm chỉ làm một phép chia chứ không biết lãi từ đâu ra. Sang năm không còn đất để bán, lãi về lại mức cũ, và P/E sẽ thành 10 dù giá không đổi.' },
        { id: 'bo-pe', text: 'Bỏ P/E, chuyển sang chọn mã theo cảm nhận', why: 'Một trường hợp lệch như vậy cho thấy bạn cần làm sạch dữ liệu đầu vào. Nếu bỏ luôn cả luật thì bạn không còn cách nào kiểm tra lại các quyết định của mình.' },
        { id: 'chan-duoi', text: 'Loại mọi mã có P/E dưới 5 cho an toàn', why: 'Luật này loại được công ty bán đất, nhưng cũng loại luôn những công ty rẻ thật, đúng nhóm mà bạn muốn mua.' },
      ],
    },
    {
      id: 'b22-nhip-doi',
      text: 'Mỗi lần hàm chạy lại, bạn phải thay một nửa [[danhmuc|danh mục]], và mỗi [[vonggiaodich|round trip]] tốn 0,35%. Khi chưa trừ phí, nếu chạy mỗi tháng thì bạn hơn VN-Index 1,9% một năm, chạy mỗi quý thì hơn 1,5%, còn chạy mỗi năm thì hơn 0,9%. Bạn chọn cách nào?',
      options: [
        { id: 'thang', text: 'Chạy mỗi tháng, vì hơn VN-Index nhiều nhất', why: 'Một năm có mười hai lần thay nửa danh mục, tốn 12 × 50% × 0,35% = 2,1%. Con số này lớn hơn cả phần 1,9% mà bạn kiếm thêm được.' },
        { id: 'quy', right: true, text: 'Chạy mỗi quý, trừ phí xong còn hơn khoảng 0,8%', why: 'Bốn lần thay tốn 0,7% nên còn lại 0,8%. Nếu mỗi năm chỉ chạy một lần thì tốn 0,175% và còn khoảng 0,73%, tức là kém hơn một chút.' },
        { id: 'nam', text: 'Chạy mỗi năm, vì tốn ít phí nhất', why: 'Tốn ít phí nhất chưa chắc còn lại nhiều nhất. Lấy 0,9% trừ 0,175% thì còn khoảng 0,73%, vẫn thua cách chạy mỗi quý một chút.' },
        { id: 'khong', text: 'Không chọn cách nào, vì phí ăn hết phần hơn', why: 'Điều này chỉ đúng khi bạn chạy mỗi tháng. Với hai cách còn lại, trừ phí xong bạn vẫn hơn VN-Index.' },
      ],
    },
    {
      id: 'b22-doi-chuan',
      text: 'Bạn chạy [[smartbeta|smart beta]] được một năm. Danh mục lãi 12%, còn [[doichuan|benchmark]] là VN-Index lãi 14%. Trong báo cáo gửi những người góp vốn, bạn nên viết gì?',
      options: [
        { id: 'thua', right: true, text: 'Năm nay thua benchmark 2 điểm phần trăm, chưa đủ để kết luận về luật', why: 'Người góp vốn trông đợi bạn làm tốt hơn một quỹ chỉ mua y theo chỉ số, nên bạn phải nói thẳng là năm nay mình thua. Nhưng một năm mới chỉ là một lần đo, và luật tốt cũng có năm thua.' },
        { id: 'thanh-cong', text: 'Thành công, vì danh mục vẫn lãi 12%', why: 'Chỉ cần mua y theo VN-Index rồi để yên là đã được 14%. Khoản lãi 12% này có được là nhờ cả thị trường đi lên, còn luật của bạn lại làm nó hụt đi 2 điểm.' },
        { id: 'hong', text: 'Thất bại, sẽ đổi ngay sang một factor khác', why: 'Nếu cứ sau một năm kém lại đổi luật thì bạn luôn chạy theo thứ vừa thắng, và không luật nào chạy đủ lâu để đánh giá được.' },
        { id: 'them-von', text: 'Năm sau tới lượt thắng bù, nên mọi người hãy góp thêm', why: 'Kết quả của năm sau không phụ thuộc vào việc năm nay thắng hay thua. Thua 2 điểm năm nay không làm khả năng thắng vào năm tới cao hơn.' },
      ],
    },
  ],
};
