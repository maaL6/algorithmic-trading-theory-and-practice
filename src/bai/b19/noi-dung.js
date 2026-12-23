import { banGhi, mang, so, theo, trong } from '../kiem.js';

const MA = ['nui', 'bien', 'rung', 'may', 'gio', 'sao'], DAU = ['dat', 'thang', 'von', 'gtgd', 'kl', 'fol', 'pe'];
const luc = (x) => trong(x, ['som', 'baocao', 'congbo', 'cungquy']);

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 10,
  kiemPhieu: luc,
  kiemVan: theo({ dau: (x) => banGhi(x, (k) => trong(k, MA), (v) => trong(v, DAU)), nop: (x) => x === true, lan: (x) => mang(x, luc, 4), g: (x) => so(x, 0.1, 0.9), ho: (x) => trong(x, ['co', 'khong']), xemHo: (x) => trong(x, ['co', 'khong']) }),
  tom: {
    y: 'Quỹ ETF phải công khai quy tắc rebalance, nên ai tính ra danh sách trước thì có thể mua trước quỹ. Vào sớm thì giá còn rẻ nhưng dễ sai mã, còn đợi cho chắc thì giá đã tăng mất một đoạn.',
    choi: 'Lọc sáu cổ phiếu theo quy tắc của chỉ số, chọn thời điểm mua trước quỹ, rồi quyết định có hedge bằng hợp đồng VN30 hay không.',
  },
  cauHoi: [
    {
      id: 'b19-ma-cu',
      text: 'Mã K đang nằm trong rổ. Kỳ này K khớp mỗi phiên 9 tỷ đồng và 130.000 cổ phiếu, [[roomngoai|room ngoại]] đã lấp 82%, [[pe|P/E]] là 33 trong khi P/E bình quân là 12. Các điều kiện khác K đều đạt. Bạn đang giữ K và định bán trước vì sợ quỹ phải bán ra. Theo quy tắc năm 2022 trong sách, K có bị loại không?',
      options: [
        { id: 'o-lai', right: true, text: 'Không, K đạt đủ ngưỡng dành cho mã đang trong rổ', why: 'Mã đang trong rổ cần khớp từ 8 tỷ và 100.000 cổ phiếu, room lấp từ 80%, P/E tối đa 3 × 12 = 36. K đạt cả bốn. Bạn định bán để tránh một đợt bán ra sẽ không xảy ra.' },
        { id: 'thanh-khoan', text: 'Có, vì mỗi phiên khớp dưới 10 tỷ và dưới 200.000 cổ phiếu', why: 'Đó là ngưỡng dành cho mã mới. Mã đang ở trong rổ được dùng ngưỡng nhẹ hơn, nên bạn phải tra đúng cột.' },
        { id: 'pe', text: 'Có, vì P/E 33 vượt quá hai lần P/E bình quân', why: 'Mức tối đa hai lần chỉ áp dụng cho mã mới. Mã đang trong rổ được tới ba lần, tức là 36.' },
        { id: 'mot-hai', text: 'Có, vì K chỉ vượt ngưỡng sát nút ở nhiều dòng', why: 'Sát nút thì bạn nên tính lại khi có số liệu chốt, nhưng quy tắc chỉ phân biệt đạt với không đạt. Với số liệu đang có thì K đạt.' },
      ],
    },
    {
      id: 'b19-beta',
      text: 'Bạn mua trước 1 tỷ đồng cổ phiếu có [[beta|beta]] 1,3, rồi [[phongho|hedge]] bằng cách short đúng 1 tỷ đồng hợp đồng VN30. Sau đó thị trường giảm 8%. Chỉ tính phần lên xuống theo thị trường, bạn lãi hay lỗ bao nhiêu?',
      options: [
        { id: 'lo-24', right: true, text: 'Lỗ khoảng 24 triệu đồng', why: 'Theo thị trường, cổ phiếu giảm 1,3 × 8% = 10,4%, tức là lỗ 104 triệu, còn hợp đồng chỉ bù được 80 triệu. Muốn bù hết thì phải short 1,3 tỷ.' },
        { id: 'khong', text: 'Không lãi không lỗ, vì hai bên bằng tiền nhau', why: 'Hai bên bằng tiền chỉ bù hết cho nhau khi beta bằng 1. Cổ phiếu này nhạy hơn thị trường nên giảm nhiều hơn phần hợp đồng bù được.' },
        { id: 'lo-80', text: 'Lỗ khoảng 80 triệu đồng', why: 'Một danh mục 1 tỷ có beta bằng 1 mà không hedge thì mới lỗ như vậy. Ở đây hợp đồng đã bù lại 80 triệu.' },
        { id: 'lai-24', text: 'Lãi khoảng 24 triệu đồng, vì phần short có lãi khi giá xuống', why: 'Phần short đúng là có lãi, được 80 triệu. Nhưng cổ phiếu có beta 1,3 lại lỗ tới 104 triệu.' },
      ],
    },
    {
      id: 'b19-lo-tin',
      text: 'Bạn tính ra mã H sắp được thêm vào rổ nhưng chưa kịp mua. Một diễn đàn lớn vừa đăng đúng danh sách của bạn, và H đã tăng 4% trong tuần. Ở các kỳ trước, mã được thêm thường tăng tổng cộng khoảng 5%. Bạn làm gì?',
      options: [
        { id: 'tinh-lai', right: true, text: 'Tính lại phần lãi còn lại sau thuế phí, rất có thể sẽ bỏ qua', why: 'Giá chỉ còn khoảng 1% để tăng, lại phải trừ 0,35% thuế phí, trong khi bạn vẫn chịu rủi ro sai mã và rủi ro thị trường. Chiến lược này chỉ lãi khi bạn biết trước người khác.' },
        { id: 'mua-them', text: 'Mua nhiều hơn dự định, vì đã có thêm người xác nhận', why: 'Có thêm người thấy giống mình thì bạn yên tâm hơn, nhưng cũng chính họ đã đẩy giá đi gần hết đoạn đường.' },
        { id: 'giu-ke-hoach', text: 'Mua đúng như kế hoạch, vì quy tắc của quỹ không hề thay đổi', why: 'Quỹ vẫn sẽ mua và dự báo của bạn vẫn đúng. Cái đã thay đổi là giá bạn phải trả để mua vào.' },
        { id: 'cho-quy', text: 'Đợi tới đúng phiên quỹ mua rồi mua theo cho chắc', why: 'Phiên đó giá thường đang ở mức cao nhất, rồi giảm dần sau khi quỹ mua xong.' },
      ],
    },
  ],
};
