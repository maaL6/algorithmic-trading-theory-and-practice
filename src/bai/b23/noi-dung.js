import { mang, nguyen, theo, trong } from '../kiem.js';
import { CO, DOI, LECH, NHIP } from './mo-phong.js';

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 10,
  kiemPhieu: (g) => trong(g, ['lon', 'gia', 'nhip', 'khong']),
  // co, nhip: đang xếp mã thứ nhất theo cỡ lệnh và chu kỳ nào. sai: số lần kết luận nhầm. b1, b2: kết luận cho hai mã. lech, doi: cách giấu đang thử. thu: các cách đã thử.
  kiemVan: theo({
    co: (x) => trong(x, CO), nhip: (x) => trong(x, NHIP), sai: (x) => nguyen(x, 0, 3),
    b1: (x) => trong(x, ['bat', 'bo', 'het']), b2: (x) => trong(x, ['toi', 'cho', 'khong']),
    lech: (x) => nguyen(x, 0, LECH.length - 1), doi: (x) => nguyen(x, 0, DOI.length - 1),
    thu: (x) => mang(x, (k) => typeof k === 'string' && /^[0-2]-[0-4]$/.test(k), 15),
  }),
  tom: {
    y: 'Thuật toán sniffing đọc các lệnh khớp để tìm những nhịp lặp lại dày hơn hẳn mức ngẫu nhiên, từ đó nhận ra một thuật toán khác đang mua bán. Thấy nhịp rồi vẫn phải chờ nó lặp tiếp mới tin được.',
    choi: 'Xem một giờ khớp lệnh có ai đang âm thầm gom cổ phiếu không, xét một nhịp đáng ngờ do thuật toán đưa ra, rồi đổi vai để giấu lệnh của chính mình.',
  },
  thuatNgu: { tanghinh: ['Stealth algorithm', 'Thuật toán cố tình đặt lệnh lộn xộn về giờ và khối lượng, để thuật toán sniffing không tìm ra pattern nào trong các lệnh đó. Sách gọi là thuật toán tàng hình.'] },
  cauHoi: [
    {
      id: 'b23-muoi-tam-cap',
      text: 'Bạn cho thuật toán sniffing quét 40 mã, mỗi mã thử 50 chu kỳ. Cuối ngày nó đưa ra 18 cặp mã và chu kỳ, cặp nào cũng ghi “xác suất do ngẫu nhiên chỉ 1%”. Bạn hiểu danh sách này thế nào?',
      options: [
        { id: 'may', right: true, text: 'Rất có thể cả 18 cặp đều là trùng hợp', why: 'Thuật toán đã thử 40 × 50 = 2.000 cặp. Dù không có ai đang gom thì 1% của 2.000 vẫn là 20 cặp. Cặp nào vẫn hiện ra trên dữ liệu ngày mai thì mới đáng để ý.' },
        { id: 'chac', text: 'Gần như chắc chắn có 18 thuật toán đang chạy', why: 'Con số 1% chỉ đúng khi bạn chọn sẵn một cặp rồi mới nhìn dữ liệu. Ở đây thuật toán xem hết 2.000 cặp rồi mới nhặt ra những cặp đẹp nhất.' },
        { id: 'bo', text: 'Thuật toán sniffing bị lỗi, nên bỏ hẳn cách này', why: 'Thuật toán vẫn làm đúng việc của nó. Cái còn thiếu là bước sau: theo dõi 18 cặp này thêm một ngày xem cặp nào lặp lại.' },
        { id: 'them', text: 'Thử thêm 500 chu kỳ nữa cho danh sách chắc hơn', why: 'Thử thêm chu kỳ thì danh sách chỉ có thêm những cặp trùng hợp. Thứ bạn cần thêm là dữ liệu mới.' },
      ],
    },
    {
      id: 'b23-chuoi-dung',
      text: 'Suốt ba giờ liền, cứ 2 phút lại có một lệnh mua 500 cổ phiếu, và bạn đã mua theo một ít. Hai mươi phút nay chuỗi lệnh đó ngừng hẳn, còn giá thì vừa tăng 4%. Bạn làm gì?',
      options: [
        { id: 'chot', right: true, text: 'Tính chuyện chốt lời phần đã mua theo', why: 'Lý do duy nhất để bạn giữ mã này là có tổ chức lớn đang gom. Giờ dấu vết của họ đã mất và giá lại chạy nhanh, đúng hai trường hợp mà sách khuyên cân nhắc chốt lời (tr. 71).' },
        { id: 'them', text: 'Mua thêm, vì giá tăng chứng tỏ họ vẫn còn gom', why: 'Dấu hiệu họ còn gom là chuỗi lệnh, mà chuỗi lệnh thì đã ngừng. Giá tăng có thể chỉ do những người mua đuổi theo như bạn.' },
        { id: 'cho', text: 'Giữ nguyên, họ nghỉ một lát rồi sẽ mua tiếp', why: 'Đã mười lệnh liền không thấy đâu, trong khi suốt ba giờ trước đó không sót lệnh nào. Bạn đang hy vọng, còn dữ liệu thì không cho thấy điều đó.' },
        { id: 'short', text: 'Bán hết rồi đặt cược là giá sẽ giảm', why: 'Họ mua xong không có nghĩa là họ sắp bán ra. Cược giá giảm là một giả thuyết khác, và bạn chưa có dữ liệu nào ủng hộ nó.' },
      ],
    },
    {
      id: 'b23-giay-so-0',
      text: 'Thuật toán của bạn cần mua 12.000 cổ phiếu trong một giờ. Nó mua 200 cổ phiếu vào đúng giây số 0 của mỗi phút, và bạn nghi có người đã nhận ra nên cứ mua trước mình. Bạn sửa gì trước?',
      options: [
        { id: 'ngau', right: true, text: 'Cho giờ đặt xê dịch ngẫu nhiên, và đổi cả cỡ lệnh', why: 'Sniffing dựa vào hai thứ lặp lại là nhịp và cỡ lệnh. Khi cả hai đều lộn xộn, bạn vẫn mua đủ 12.000 cổ phiếu trong giờ đó mà khó bị nhận ra hơn nhiều.' },
        { id: 'giay-17', text: 'Chuyển sang mua vào giây thứ 17 của mỗi phút', why: 'Nếu xếp lệnh theo chu kỳ 60 giây thì cột chấm chỉ dời từ vị trí 0 sang vị trí 17, và nó vẫn là một cột thẳng.' },
        { id: 'nua', text: 'Chia đôi: mua 100 cổ phiếu mỗi 30 giây', why: 'Nhịp vẫn đều như cũ, mà giờ có tới 120 lệnh giống nhau, nên người ta có gấp đôi bằng chứng.' },
        { id: 'mot-lan', text: 'Mua một lần cả 12.000 cổ phiếu để khỏi lộ nhịp', why: 'Đúng là không còn nhịp để nhận ra, nhưng một lệnh lớn thì ai cũng thấy ngay, và chính nó sẽ đẩy giá lên trước khi bạn mua xong.' },
      ],
    },
  ],
};
