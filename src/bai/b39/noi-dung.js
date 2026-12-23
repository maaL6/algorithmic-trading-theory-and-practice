import { mang, nguyen, so, theo, trong } from '../kiem.js';

const may = (m) => m !== null && typeof m === 'object' && Object.keys(m).length === 3 && so(m.tre, 0.2, 5) && trong(m.loai, ['tt', 'gh']) && typeof m.canh === 'boolean';

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 10,
  kiemPhieu: (g) => trong(g, ['khong', 'it', 'nua', 'mot']),
  kiemVan: theo({ ghep: (x) => typeof x === 'boolean', dot: (x) => mang(x, may, 60), nop: (x) => nguyen(x, 0, 60) }),
  tom: {
    y: 'Tài khoản nhỏ dùng để kiểm tra giả định: lệnh khớp trễ bao lâu, giá khớp kém bao nhiêu, bao nhiêu tín hiệu khớp được, hệ thống có chạy ổn định không. Vài chục lệnh thì chưa đủ để kết luận về lãi.',
    choi: 'So từng lệnh thật với paper trading cùng ngày, sửa thiết lập tới khi đạt cả bốn chỉ số, rồi xem chuyện gì xảy ra khi tăng lên 100 hợp đồng.',
  },
  cauHoi: [
    {
      id: 'b39-tru-ca-hai',
      text: 'Đồng nghiệp viết hàm tính giá khớp cho paper trading: lệnh nào cũng khớp ở giá hiện tại trừ 0,3 điểm. Ngoài thực tế, mỗi lần mua hay bán bạn đều khớp xấu hơn 0,3 điểm. Sau một round trip mua rồi bán, paper trading sai bao nhiêu?',
      options: [
        { id: 'dung', text: 'Không sai, vì slippage đã được trừ ở cả hai lần', why: 'Với lệnh bán thì trừ là đúng. Nhưng với lệnh mua, trừ đi lại thành mua được rẻ hơn, tức là slippage đang có lợi cho bạn.' },
        { id: 'ba', text: 'Đẹp hơn thực tế 0,3 điểm mỗi round trip', why: 'Bạn mới tính một nửa. Ở lần mua, hàm này vừa quên mất 0,3 điểm phải trả thêm, vừa cộng nhầm 0,3 điểm có lợi.' },
        { id: 'sau', right: true, text: 'Đẹp hơn thực tế 0,6 điểm mỗi round trip', why: 'Mua rẻ hơn 0,3 rồi bán cũng rẻ hơn 0,3, hai khoản triệt tiêu nhau nên paper trading giống như không có slippage. Thực tế bạn mất 0,3 lúc mua và 0,3 lúc bán. Viết đúng thì lệnh mua phải cộng, còn lệnh bán phải trừ.' },
        { id: 'xau', text: 'Xấu hơn thực tế 0,3 điểm mỗi round trip', why: 'Hàm này không trừ dư ở chỗ nào cả. Lệnh mua được ghi ở giá đẹp hơn giá thật, nên kết quả chỉ có thể đẹp hơn thực tế.' },
      ],
    },
    {
      id: 'b39-do-lai',
      text: 'Tài khoản nhỏ đã chạy đủ 40 lệnh. Paper trading trừ sẵn 0,15 điểm slippage và còn lãi 0,4 điểm mỗi lệnh. Đo trên lệnh thật thì slippage là 0,5 điểm. Bạn làm gì?',
      options: [
        { id: 'them', text: 'Chạy thêm 40 lệnh nữa rồi mới kết luận', why: 'Slippage đo trên 40 lệnh đã khá chắc, vì nó ít phụ thuộc vào chuyện giá lên hay xuống. Chạy thêm là trả tiền để đo lại một điều đã rõ.' },
        { id: 'von', text: 'Tăng vốn để phần lãi bù được slippage', why: 'Slippage tính trên từng hợp đồng nên tăng vốn không làm nó nhỏ đi. Lệnh lớn hơn thường còn khớp ở giá xấu hơn nữa.' },
        { id: 'chay', text: 'Lên tài khoản chính, vì trừ hết rồi vẫn còn lãi', why: 'Lãi chỉ còn 0,05 điểm, nhỏ hơn cả một bước giá là 0,1 điểm. Giả định lệch thêm một chút nữa là lỗ.' },
        { id: 'sua', right: true, text: 'Dừng lại, backtest với mức 0,5 rồi xét tiếp', why: 'Lệch 0,35 điểm là đã vượt mốc 0,3 của sách. Lãi thật chỉ còn 0,4 − 0,35 = 0,05 điểm mỗi lệnh, nên bạn phải giảm slippage hoặc quay lại sửa ý tưởng.' },
      ],
    },
    {
      id: 'b39-sap-giua-lenh',
      text: 'Trong 20 phiên, uptime của hệ thống là 99,2%, cao hơn mốc 99% của sách. Toàn bộ 0,8% còn lại là một lần sập dài 38 phút, đúng lúc đang giữ [[vithe|vị thế]]. Đã lên tài khoản chính được chưa?',
      options: [
        { id: 'len', text: 'Được rồi, 99,2% là đã qua mốc', why: 'Con số trung bình che mất điều đáng sợ nhất: 38 phút giữ vị thế mà không ai cắt lỗ được. Đạt 99% mới chỉ là điều kiện cần, chưa phải là đủ.' },
        { id: 'chua', right: true, text: 'Chưa, phải có cách đóng vị thế khi hệ thống sập', why: 'Với 100 hợp đồng, giá đi ngược 5 điểm trong 38 phút là mất 50 triệu đồng. Làm xong phần này, bạn hãy chạy thử lại, kể cả tình huống rút phích cắm.' },
        { id: 'nua-von', text: 'Được, nhưng chỉ dùng nửa vốn cho an toàn', why: 'Dùng nửa vốn thì khoản lỗ nhỏ đi một nửa, còn lỗi thì vẫn nằm nguyên ở đó.' },
        { id: 'bo', text: 'Không bao giờ, hệ thống đã sập một lần thì sẽ sập nữa', why: 'Hệ thống nào rồi cũng có lúc sập. Điều bạn cần là biết trước chuyện gì sẽ xảy ra với vị thế khi nó sập.' },
      ],
    },
  ],
};
