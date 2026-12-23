import { mang, nguyen, theo, trong } from '../kiem.js';

const cap = (x) => Array.isArray(x) && x.length === 2 && nguyen(x[0], 1, 10) && nguyen(x[1], 1, 20);

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 9,
  kiemPhieu: (g) => trong(g, ['xu', 'hiem', 'ba', 'chac']),
  kiemVan: theo({ tha: (x) => x === true, hd: (x) => trong(x, [0, 1, 3]), xem: (x) => nguyen(x, 0, 999), cap: (x) => mang(x, cap, 60), co: (x) => mang(x, (t) => trong(t, [1, 2, 4, 8]), 4) }),
  tom: {
    y: 'Scalping là vào ra rất nhanh, nhiều lần trong ngày, mỗi lần chỉ lấy một khoản lãi nhỏ. Lãi mỏng nên phí rất dễ ăn hết, và một lệnh thua lớn có thể xóa sạch lãi của rất nhiều lệnh thắng.',
    choi: 'Cho 1.000 bot vào lệnh ngẫu nhiên để xem một sao kê toàn thắng đáng tin tới đâu, tự đặt take-profit và stop-loss cho chúng, rồi tìm mức giúp một bot biết đoán hướng có lãi.',
  },
  cauHoi: [
    {
      id: 'b18-hoa-von',
      text: 'Bot của bạn đặt [[chotloi|take-profit]] 2 điểm và [[catlo|stop-loss]] 4 điểm, phí là 0,4 điểm mỗi round trip. Nó phải thắng ít nhất bao nhiêu phần trăm số lệnh để không bị lỗ?',
      options: [
        { id: 'b73', right: true, text: 'Khoảng 73%', why: 'Sau phí, lệnh thắng còn lãi 1,6 điểm và lệnh thua mất 4,4 điểm. Mức hòa vốn là 4,4 ÷ (1,6 + 4,4) = 73,3%.' },
        { id: 'b50', text: '50%, thắng nhiều hơn thua là có lãi', why: 'Điều này chỉ đúng khi mỗi lần thắng được bằng mỗi lần thua và không có phí. Ở đây một lệnh thua lấy mất lãi của gần ba lệnh thắng.' },
        { id: 'b67', text: 'Khoảng 67%', why: 'Đây là 4 ÷ (2 + 4), tức là mức hòa vốn khi chưa tính phí. Vào lệnh ngẫu nhiên thì win rate cũng đã sẵn ở mức đó.' },
        { id: 'b33', text: 'Khoảng 33%, vì lãi 2 điểm bằng một phần ba của 6 điểm', why: 'Phép chia này bị ngược. Stop-loss càng xa thì bot càng phải thắng nhiều lần hơn để bù lại.' },
      ],
    },
    {
      id: 'b18-hai-bot',
      text: 'Bot X thắng 90% số lệnh, mỗi lần thắng được 1 điểm và mỗi lần thua mất 9 điểm. Bot Y thắng 45% số lệnh, mỗi lần thắng được 4 điểm và mỗi lần thua mất 3 điểm. Cả hai đều trả 0,4 điểm phí mỗi lệnh. Bạn giao vốn cho bot nào?',
      options: [
        { id: 'khong', right: true, text: 'Không giao cho bot nào', why: 'Bot X: 0,9 × 1 − 0,1 × 9 − 0,4 = −0,4 điểm mỗi lệnh. Bot Y: 0,45 × 4 − 0,55 × 3 − 0,4 = −0,25 điểm mỗi lệnh. Về lâu dài cả hai đều lỗ.' },
        { id: 'x', text: 'Bot X, vì thắng 90% là rất hiếm', why: 'Take-profit 1 điểm và stop-loss 9 điểm thì vào lệnh ngẫu nhiên cũng thắng 90%. Win rate đó có được là nhờ cách đặt hai mức, chưa cho thấy bot biết đoán hướng.' },
        { id: 'y', text: 'Bot Y, vì mỗi lần thắng được nhiều hơn mỗi lần thua', why: 'Bot Y khá hơn bot X, và trước phí thì còn lãi 0,15 điểm mỗi lệnh. Nhưng trừ 0,4 điểm phí xong thì vẫn lỗ.' },
        { id: 'ca-hai', text: 'Chia đôi cho cả hai để bù trừ cho nhau', why: 'Hai bot đều lỗ về lâu dài thì gộp lại vẫn lỗ. Chia vốn giúp equity curve bớt giật, nhưng không làm nó đi lên.' },
      ],
    },
    {
      id: 'b18-co-phieu',
      text: 'Một người bạn muốn scalping một [[cophieu|cổ phiếu]]: mua 100 triệu đồng, giá lên 0,3% là bán, mỗi ngày làm mười lần như vậy. Theo sách, thuế và phí cho một round trip là 0,35%. Vấn đề lớn nhất của kế hoạch này là gì?',
      options: [
        { id: 'phi', right: true, text: 'Take-profit còn nhỏ hơn thuế và phí', why: 'Thắng cũng vẫn lỗ: lãi 300.000 đồng mà thuế và phí là 350.000 đồng. Đó là chưa kể mua xong còn phải chờ cổ phiếu về, nên không thể làm mười lần một ngày.' },
        { id: 'api', text: 'Chưa có hệ thống đặt lệnh tự động đủ nhanh', why: 'Hệ thống nhanh chỉ giúp gửi lệnh kịp lúc. Khi lệnh thắng nào cũng lỗ 50.000 đồng thì gửi nhanh hơn chỉ làm lỗ nhanh hơn.' },
        { id: 'von', text: 'Vốn 100 triệu còn quá ít để khoản lãi 0,3% trở nên đáng kể', why: 'Cả lãi lẫn phí đều tính theo phần trăm. Vốn gấp mười lần thì khoản lỗ cũng gấp mười lần.' },
        { id: 'song', text: 'Cổ phiếu ít khi tăng được 0,3% trong một ngày', why: 'Biên độ một ngày trên HOSE là 7%, nên tăng 0,3% là chuyện bình thường. Mà giá có tăng đủ 0,3% thì vẫn không bù được thuế và phí.' },
      ],
    },
  ],
};
