import { mang, nguyen, trong } from '../kiem.js';

const CACH = ['gap', 'pov', 'twap'];
// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 9,
  kiemPhieu: (g) => trong(g, CACH),
  kiemVan: (p) => Object.keys(p).every((k) => ['cach', 'toi', 'doi', 'luot', 'ngay'].includes(k))
    && (p.cach === undefined || trong(p.cach, CACH)) && (p.toi === undefined || trong(p.toi, [0, 5, 99])) && (p.doi === undefined || p.doi === null || trong(p.doi, CACH))
    && (p.luot === undefined || mang(p.luot, (x) => x && trong(x.cach, CACH) && (x.doi === null || trong(x.doi, CACH)), 20)) && (p.ngay === undefined || mang(p.ngay, (x) => nguyen(x, 2, 40), 60)),
  tom: {
    y: 'Lệnh quá lớn so với thanh khoản sẽ tự đẩy giá về phía bất lợi cho bạn. POV, VWAP và TWAP chia nhỏ lệnh để giảm phần thiệt đó, mỗi cách đánh đổi giữa giá mua và ngày xong.',
    choi: 'Mua 5 triệu cổ phiếu cho một quỹ: chọn cách chia lệnh, xử lý khi thị trường thay đổi giữa chừng, rồi tìm số phiên vừa với hạn mức sếp giao.',
  },
  cauHoi: [
    {
      id: 'b08-han-chot',
      text: 'Quỹ phải bán xong 3.000.000 cổ phiếu trong 10 phiên để có tiền trả cho khách. Mã này mỗi ngày khớp khoảng 3.000.000, nhưng có tuần chỉ còn một phần ba. Bạn chọn cách nào?',
      options: [
        { id: 'deu', right: true, text: 'Mỗi phiên bán 300.000, tới phiên 10 là hết', why: 'Đã có hạn trả tiền thì phải chọn cách biết trước ngày xong. Ngày thường bạn chiếm 10% khối lượng khớp, gặp tuần thanh khoản thấp thì lên 30% và phải chịu bán rẻ hơn một chút.' },
        { id: 'pov', text: 'Bán theo 10% khối lượng khớp để lệnh lúc nào cũng nhỏ', why: 'Nếu thanh khoản bình thường thì vừa đủ 10 phiên. Chỉ cần vài phiên thanh khoản thấp là bạn trễ hạn, mà khách thì không chờ được. Cách này hợp khi không bị hẹn ngày.' },
        { id: 'cuoi', text: 'Giữ tới phiên cuối rồi mới bán, biết đâu giá lên', why: 'Bạn chịu rủi ro giá suốt chín phiên, rồi bán ra một lượng bằng cả ngày khớp của thị trường và tự ép giá mình xuống.' },
        { id: 'dau', text: 'Bán hết ngay phiên đầu cho chắc tiền', why: 'Đúng là chắc chắn kịp hạn, nhưng lệnh của bạn bằng 100% khối lượng khớp của một ngày. Bạn có tới 10 phiên nên không cần trả cái giá đó.' },
      ],
    },
    {
      id: 'b08-dong-gap-doi',
      text: 'Bạn cần mua 200.000 cổ phiếu của một mã mỗi ngày khớp 400.000, dùng [[pov|POV]] 10%. Từ phiên đầu, thanh khoản bỗng tăng gấp đôi. Thuật toán của bạn sẽ mua thế nào?',
      options: [
        { id: 'ba', right: true, text: 'Mua 80.000 mỗi phiên, xong trong phiên thứ ba', why: '10% của 800.000 là 80.000 mỗi phiên. 200.000 ÷ 80.000 = 2,5, tức là xong giữa phiên thứ ba. POV mua nhiều hay ít là tùy khối lượng khớp thật trên thị trường.' },
        { id: 'nam', text: 'Vẫn mua 40.000 mỗi phiên, xong sau năm phiên', why: 'Mỗi phiên mua một lượng cố định là cách của TWAP. POV giữ cố định tỷ lệ, còn số cổ phiếu thì thay đổi theo thị trường.' },
        { id: 'muoi', text: 'Mua 20.000 mỗi phiên, vì nhiều người tranh mua hơn', why: 'Ngược lại mới đúng. Thanh khoản tăng thì 10% của nó cũng tăng theo, nên mỗi phiên bạn mua được nhiều hơn.' },
        { id: 'mot', text: 'Mua đủ 200.000 ngay phiên đầu, vì giờ dễ mua hơn', why: 'Dù tăng gấp đôi thì cả ngày cũng chỉ khớp 800.000. Mua hết trong một ngày là chiếm 25%, vượt xa mức 10% bạn đã đặt.' },
      ],
    },
    {
      id: 'b08-vwap-tin-tuc',
      text: 'Thuật toán của bạn mua theo [[vwap|VWAP]], chia lệnh dựa trên khối lượng từng khung giờ của 20 phiên trước. Sáng nay có tin lớn: buổi sáng khớp gấp ba ngày thường, buổi chiều gần như không ai giao dịch. Thuật toán sẽ làm gì?',
      options: [
        { id: 'lich', right: true, text: 'Cứ mua theo lịch cũ, nên buổi chiều lệnh thành quá lớn', why: 'Lịch mua được tính từ dữ liệu cũ, còn thị trường hôm nay ra sao thì thuật toán không nhìn. Buổi sáng khớp gấp ba mà nó vẫn chỉ mua phần đã tính, tới buổi chiều vắng nó vẫn đặt đủ phần đã hẹn.' },
        { id: 'nhanh', text: 'Mua nhanh gấp ba vào buổi sáng để tận dụng thanh khoản', why: 'Đó là cách của POV, vì POV nhìn vào khối lượng đang khớp thật. VWAP chỉ đi theo lịch đã tính sẵn.' },
        { id: 'dung', text: 'Dừng lại, vì hôm nay không giống dữ liệu quá khứ', why: 'Không ai viết luật dừng đó cho nó. VWAP không tự biết hôm nay có gì lạ, muốn nó dừng thì bạn phải viết thêm một điều kiện.' },
        { id: 'doi-phien', text: 'Dời phần của buổi chiều sang phiên hôm sau', why: 'Người ta chọn VWAP để xong đúng hạn. Dời lịch theo thị trường là cách của POV.' },
      ],
    },
  ],
};
