import { nguyen, so, theo, trong } from '../kiem.js';

const buoc = (a, b) => (x) => so(x, a, b) && Number.isInteger(x * 2);

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 10,
  // Tiêu chí chốt trước phiên 1: ngưỡng dừng, mức lãi tối thiểu, và điều sẽ làm khi thua liên tiếp.
  kiemPhieu: (g) => g !== null && typeof g === 'object' && Object.keys(g).length === 3 && buoc(3, 12)(g.nguong) && buoc(0, 8)(g.lai) && trong(g.hua, ['giu', 'loc', 'tat']),
  kiemVan: theo({ n: (x) => nguyen(x, 0, 20), quyet: (x) => trong(x, ['giu', 'loc', 'lai', 'dung']), xong: (x) => typeof x === 'boolean' }),
  tom: {
    y: 'Hãy viết tiêu chí bằng con số trước khi paper trading rồi giữ nguyên luật cho tới hết. Nếu sửa luật giữa chừng thì những phiên đã thấy không còn là dữ liệu tương lai, nên phải đếm lại từ đầu.',
    choi: 'Chốt ngưỡng dừng và mức lãi tối thiểu, cho thuật toán chạy 40 phiên paper trading, rồi quyết định có sửa luật không khi gặp một chuỗi lệnh thua.',
  },
  cauHoi: [
    {
      id: 'b38-don-bay-4',
      text: 'Khi chạy [[trongmau|out-of-sample]] không dùng [[donbay|leverage]], thuật toán có [[mdd|max drawdown]] 5%. Bạn định chạy thật với leverage 4 lần và chỉ chịu được drawdown 25% tài khoản. Nếu tính thêm khả năng drawdown lớn gấp 1,5 lần con số cũ, như mốc 150% ở tr. 172 của sách, thì kế hoạch này có ổn không?',
      options: [
        { id: 'on', text: 'Ổn, vì 5% × 4 = 20%, vẫn dưới 25%', why: 'Cách tính này coi quá khứ là trường hợp xấu nhất có thể xảy ra. Drawdown sắp tới hoàn toàn có thể lớn hơn mức đã thấy, nên mới phải nhân thêm 1,5.' },
        { id: 'ha', right: true, text: 'Chưa ổn, phải hạ leverage xuống khoảng 3,3 lần', why: '5% × 1,5 × 4 = 30%, vượt mức bạn chịu được. Lấy 25 ÷ 7,5 thì ra 3,33 lần.' },
        { id: 'giay', text: 'Ổn, vì hai tháng paper trading không có drawdown nào tới 5%', why: 'Hai tháng là khoảng ngắn, chưa gặp giai đoạn xấu là chuyện bình thường. Con số đó cũng không cho biết tài khoản của bạn chịu được bao nhiêu.' },
        { id: 'bo', text: 'Không ổn, thuật toán có drawdown 5% thì không nên dùng', why: 'Drawdown 5% không có nghĩa là thuật toán dở. Thứ cần chỉnh là leverage, để drawdown sau khi nhân lên vẫn nằm trong mức bạn chịu được.' },
      ],
    },
    {
      id: 'b38-sua-phi',
      text: 'Paper trading tới tuần thứ ba, bạn phát hiện đoạn code tính phí bị sai: lệnh nào cũng được ghi phí là 0 đồng. Luật vào lệnh không dùng tới phí. Bạn làm gì?',
      options: [
        { id: 'khong', text: 'Không đụng vào, đã khóa thì khóa hết', why: 'Thứ phải khóa là luật và tham số. Phí thuộc về phần đo kết quả, để sai thì cả báo cáo sẽ đẹp hơn sự thật.' },
        { id: 'cuoi-ky', text: 'Ghi chú lại, cuối kỳ trừ đi một khoản ước chừng', why: 'Phí tính được chính xác cho từng lệnh, nên không có lý do gì để ước chừng. Thuế và phí phải được tính đủ ngay trong giai đoạn này.' },
        { id: 'sua', right: true, text: 'Sửa, rồi tính lại phí cho mọi lệnh đã ghi', why: 'Luật không đổi nên các lệnh vẫn y nguyên, chỉ có cách đo được sửa cho đúng. Nếu luật có dùng phí để quyết định vào lệnh thì mới phải đếm lại từ phiên 1.' },
        { id: 'lai-tu-dau', text: 'Sửa, rồi bỏ ba tuần đã chạy và đếm lại từ đầu', why: 'Như vậy là thận trọng quá mức cần thiết. Tín hiệu và giờ vào lệnh không hề đổi, nên ba tuần đó vẫn là dữ liệu chưa ai biết trước.' },
      ],
    },
    {
      id: 'b38-thieu-mot-chut',
      text: 'Hết 40 phiên, thuật toán lãi 1,2% mỗi tháng, thấp hơn mức 1,5% bạn đã viết ra. Hai tháng vừa rồi thị trường đi ngang, và trong quá khứ, những giai đoạn đi ngang nó cũng chỉ lãi khoảng 1,1%. Bạn ghi gì vào báo cáo?',
      options: [
        { id: 'ha-muc', text: 'Đạt, sau khi hạ mức xuống 1% vì thị trường xấu', why: 'Lý do nghe hợp lý, nhưng bạn chỉ nghĩ ra nó sau khi đã thấy kết quả. Nếu mức nào cũng hạ được kiểu này thì tiêu chí không còn loại được thuật toán nào.' },
        { id: 'bo', text: 'Không đạt, bỏ thuật toán này và quay về bước 1', why: 'Nó đang chạy giống những giai đoạn tương tự trong quá khứ, nên chưa có dấu hiệu hỏng. Bỏ lúc này là hơi vội.' },
        { id: 'tang', text: 'Đạt, sau khi tăng leverage cho đủ 1,5%', why: 'Tăng leverage thì lãi trông đẹp hơn, nhưng drawdown cũng lớn lên theo. Bạn đang nhận thêm rủi ro chỉ để che một con số.' },
        { id: 'chua', right: true, text: 'Chưa đạt, paper trading thêm và giữ nguyên luật', why: 'Tiêu chí đã viết thì không sửa sau khi biết kết quả. Còn thuật toán vẫn chạy giống như trong quá khứ, nên đáng được thêm thời gian.' },
      ],
    },
  ],
};
