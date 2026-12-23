import { nguyen } from '../kiem.js';

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 8,
  kiemPhieu: (g) => ['A', 'B', 'nhau'].includes(g),
  kiemVan: (p) => nguyen(p.round, 1, 1e6) && nguyen(p.n, 0, 10_000) && (p.call === null || p.call === 1 || p.call === 2)
    && Array.isArray(p.log) && p.log.every((x) => x && nguyen(x.n, 1, 10_000) && typeof x.right === 'boolean'),
  tom: {
    y: 'Vài lệnh thắng hay thua chưa nói lên điều gì. Theo luật số lớn, phải có đủ nhiều lệnh, và lệnh nào cũng làm theo đúng một luật, thì kết quả trung bình mới cho biết chiến lược tốt hay dở. Máy giữ được sự nhất quán đó tốt hơn người.',
    choi: 'Đoán xem kết quả của thuật toán nào nhiều khả năng chỉ là ăn may, rồi tung hai con xúc xắc để tìm con bị đổ chì, và tự quyết định tung bao nhiêu lần thì đủ chắc để dừng.',
  },
  cauHoi: [
    {
      id: 'b02-chuoi-thua',
      text: 'Khi [[kiemthu|backtest]] trên 1.000 lệnh, thuật toán của bạn có [[tylethang|win rate]] 54%, mỗi lệnh thắng lãi bao nhiêu thì mỗi lệnh thua lỗ bấy nhiêu. Hôm nay nó vừa thua 6 lệnh liền. Bạn làm gì?',
      options: [
        { id: 'giu', right: true, text: 'Để nó chạy tiếp đúng luật và ghi chép lại', why: 'Với win rate 54%, trung bình cứ 1.000 lệnh lại có khoảng 5 chuỗi thua dài từ 6 lệnh trở lên. Vì vậy thua sáu lệnh liền chưa đủ để nói thuật toán đã hỏng.' },
        { id: 'gap-doi', text: 'Tăng gấp đôi khối lượng, vì sắp tới lượt thắng', why: 'Lệnh sau không biết gì về lệnh trước. Trung bình tiến về kỳ vọng là nhờ có thêm rất nhiều lệnh mới, chứ không ai bù lại cho bạn sáu lệnh vừa thua.' },
        { id: 'tat', text: 'Dừng thuật toán, vì con số 54% đã bị bác bỏ', why: 'Sáu lệnh là quá ít để bác bỏ một con số đo trên 1.000 lệnh. Nếu cứ gặp chuỗi thua là dừng thì bạn sẽ không bao giờ chạy đủ số lệnh để đánh giá.' },
        { id: 'bo-qua', text: 'Bỏ qua vài tín hiệu, chờ nó thắng lại rồi vào tiếp', why: 'Từ lúc đó, thứ bạn đang chạy đã là một chiến lược khác, mà chiến lược này thì chưa ai backtest.' },
      ],
    },
    {
      id: 'b02-ky-vong-am',
      text: 'Một thuật toán có [[tylethang|win rate]] 60%. Mỗi lệnh thắng lãi 1 triệu, mỗi lệnh thua mất 2 triệu. Bạn cho nó chạy 5.000 lệnh thay vì 50. Kết quả nào hợp lý nhất?',
      options: [
        { id: 'lo', right: true, text: 'Gần như chắc chắn lỗ, khoảng 1 tỷ đồng', why: 'Kỳ vọng của mỗi lệnh là 0,6 × 1 − 0,4 × 2 = −0,2 triệu, nhân với 5.000 lệnh là −1 tỷ. Càng nhiều lệnh thì kết quả càng sát kỳ vọng, nên khi kỳ vọng âm thì càng chạy càng chắc lỗ.' },
        { id: 'lai', text: 'Lãi, vì win rate trên 50% và chạy đủ nhiều lệnh', why: 'Sách cũng nói gần như vậy (tr. 6), nhưng điều đó chỉ đúng khi mức lãi của lệnh thắng bằng mức lỗ của lệnh thua. Ở đây mỗi lệnh thua lấy hết lãi của hai lệnh thắng.' },
        { id: 'hoa', text: 'Quanh mức hòa vốn, vì nhiều lệnh thì lãi lỗ bù trừ nhau', why: 'Nhiều lệnh thì trung bình tiến về kỳ vọng, mà kỳ vọng ở đây là một số âm chứ không phải số 0.' },
        { id: 'khong-biet', text: 'Không đoán được, vì từng lệnh đều ngẫu nhiên', why: 'Từng lệnh riêng lẻ thì đúng là không đoán được. Nhưng tổng của 5.000 lệnh thì đoán được khá sát, và đó chính là luật số lớn.' },
      ],
    },
    {
      id: 'b02-bo-lenh',
      text: 'Hai tháng qua chiến lược của bạn bị lỗ. Xem lại sổ ghi chép thì trong 120 [[tinhieu|tín hiệu]], bạn đặt lệnh bằng tay và bỏ 40 tín hiệu vì bận hoặc vì ngại. Kết luận nào đứng vững?',
      options: [
        { id: 'chua', right: true, text: 'Chưa kết luận được gì về chiến lược', why: 'Khoản lỗ này là của chiến lược cộng với thói quen bỏ lệnh. Muốn đánh giá riêng chiến lược thì phải backtest lại đủ 120 tín hiệu, mà 120 vẫn còn dưới mức 300 lệnh. Nếu để máy đặt lệnh thì đã không có chuyện này.' },
        { id: 'do', text: 'Chiến lược này dở, cần đổi', why: 'Biết đâu 40 lệnh bị bỏ lại chính là những lệnh lãi. Bạn vẫn chưa hề đo được chiến lược ban đầu.' },
        { id: 'tot', text: 'Chiến lược này tốt, lỗ là do bỏ lệnh', why: 'Cũng có thể 40 lệnh bị bỏ còn lỗ nặng hơn. Khi chưa tính lại 40 lệnh đó thì bạn chưa có cơ sở để nói chiến lược tốt.' },
        { id: 'du', text: 'Tám mươi lệnh đã vào là đủ để đánh giá', why: 'Tám mươi lệnh này là do bạn chọn lựa mà có, không phải mẫu ngẫu nhiên, lại còn ít hơn mức 300 lệnh mà sách yêu cầu.' },
      ],
    },
  ],
};
