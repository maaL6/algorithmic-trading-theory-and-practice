import { banGhi, nguyen, so, theo, trong } from '../kiem.js';

const duong = (k) => trong(k, ['gia', 'thang', 'dai']);

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 9,
  kiemPhieu: (g) => trong(g, ['10', '22', '25', '0']),
  kiemVan: (p) => !Array.isArray(p) && Object.keys(p).length > 0 && theo({
    mo: (x) => nguyen(x, 1, 4), lan: (x) => banGhi(x, duong, (n) => nguyen(n, 0, 999)), xong: (x) => banGhi(x, duong, (v) => trong(v, ['tim', 'chi'])),
    doan: (x) => trong(x, [50, 200, 500]), nguong: (x) => so(x, 1, 3),
  })(p),
  tom: {
    y: 'Max drawdown là lần vốn giảm sâu nhất, tính từ một đỉnh xuống đáy sau đó. Con số này lúc backtest là mốc để biết khi nào nên dừng thuật toán đang chạy thật.',
    choi: 'Tìm drawdown lớn nhất trên ba đường, rồi kéo ngưỡng dừng để xem 1.000 thuật toán tốt và 1.000 thuật toán hỏng bị dừng ra sao.',
  },
  cauHoi: [
    {
      id: 'b44-rut-tien',
      text: 'Tài khoản có 500 triệu đồng. Cuối tháng bạn rút 150 triệu về sửa nhà, còn thuật toán không có [[lenh|lệnh]] nào lỗ. Đoạn code của bạn tính [[mdd|max drawdown]] thẳng từ số dư nên báo 30%, chạm [[nguongdung|ngưỡng dừng]]. Bạn sửa gì?',
      options: [
        { id: 'tach', right: true, text: 'Loại tiền nạp vào và rút ra trước khi tính drawdown', why: 'Max drawdown dùng để đo xem thuật toán làm mất bao nhiêu, mà 150 triệu này là do bạn quyết định rút chứ không phải do thuật toán. Nếu chỉ tính trên lãi lỗ, coi như chưa rút, thì drawdown hôm đó là 0%.' },
        { id: 'tat', text: 'Không sửa gì, đã chạm ngưỡng thì phải dừng', why: 'Giữ đúng ngưỡng là tốt, nhưng ở đây con số bị đo sai. Ngưỡng 30% được đặt cho khoản lỗ, mà thuật toán chưa làm mất đồng nào.' },
        { id: 'noi', text: 'Nới ngưỡng lên 45% cho những tháng có rút tiền', why: 'Nếu nới như vậy, lần sau thuật toán lỗ thật 40% trong một tháng có rút tiền thì cũng không có cảnh báo nào.' },
        { id: 'nap', text: 'Nạp lại 150 triệu để số dư về 500 triệu rồi chạy tiếp', why: 'Số dư quay về chỗ cũ, nhưng con số 30% đã nằm trong lịch sử và sẽ còn ở đó mãi. Nếu bạn nạp tiền đúng lúc thuật toán đang lỗ thật thì còn tệ hơn, vì tiền nạp vào sẽ che mất drawdown.' },
      ],
    },
    {
      id: 'b44-chia-von',
      text: 'Tính tới ngày 1/4/2023, thuật toán Genesis của nhóm tác giả có MDD 12,48%, còn Moon có MDD 51,88%. Bạn có 1 tỷ đồng và muốn chia sao cho nếu mỗi thuật toán gặp lại đúng drawdown đó thì hai bên mất số tiền bằng nhau. Bạn chia thế nào?',
      options: [
        { id: 'tam-hai', right: true, text: 'Genesis 800 triệu, Moon 200 triệu', why: 'Genesis mất 800 × 12,48% ≈ 100 triệu, Moon mất 200 × 51,88% ≈ 104 triệu. MDD của Moon lớn hơn gấp bốn lần, nên phần vốn của nó cũng phải nhỏ đi chừng ấy lần. Đây chỉ là những drawdown đã từng xảy ra, lần tới vẫn có thể sâu hơn.' },
        { id: 'deu', text: 'Mỗi bên 500 triệu', why: 'Chia đều tiền thì chưa phải là chia đều rủi ro. Với cách này, Moon có thể làm mất 259 triệu, trong khi Genesis chỉ mất 62 triệu.' },
        { id: 'nguoc', text: 'Genesis 200 triệu, Moon 800 triệu', why: 'Drawdown sâu hơn không có nghĩa là sẽ lãi nhiều hơn. Nếu chia kiểu này thì riêng Moon có thể làm mất 415 triệu.' },
        { id: 'don', text: 'Genesis cả 1 tỷ, vì nó an toàn nhất', why: 'MDD nhỏ có thể chỉ vì Genesis mới chạy một thời gian ngắn, và bạn cũng chưa biết nó lãi bao nhiêu. Cách này cũng không đúng yêu cầu ban đầu, vì Moon không nhận đồng nào.' },
      ],
    },
    {
      id: 'b44-dai-ngan',
      text: 'Bạn chạy [[kiemthu|backtest]] trên một năm dữ liệu và được MDD 8%. Sau bốn năm chạy thật, MDD là 11%, còn lãi vẫn đúng như kỳ vọng. Kết luận nào hợp lý nhất?',
      options: [
        { id: 'chua', right: true, text: 'Chưa có gì lạ, vì bốn năm thì dễ gặp drawdown sâu hơn một năm', why: 'MDD là lần giảm tệ nhất trong cả giai đoạn, nên giai đoạn càng dài thì con số chỉ có thể giữ nguyên hoặc lớn thêm. 11% mới bằng 1,4 lần mức lúc backtest, chưa tới mốc 1,5 lần mà nhóm tác giả dùng để tạm dừng.' },
        { id: 'hong', text: 'Thuật toán đã hỏng, vì drawdown sâu hơn lúc backtest', why: 'Backtest một năm là một mẫu khá ngắn. Nếu lấy lần giảm tệ nhất trong một năm làm giới hạn cho cả bốn năm thì gần như thuật toán nào cũng bị coi là hỏng.' },
        { id: 'tot', text: 'Thuật toán tốt hơn dự kiến, vì chia ra mỗi năm chỉ 2,75%', why: 'Drawdown không chia đều theo năm được. 11% này mất trong một lần, và lúc đó bạn phải chịu đủ cả 11%.' },
        { id: 'sai-may', text: 'Backtest có lỗi, vì đúng ra hai con số phải bằng nhau', why: 'Hai giai đoạn khác nhau thì lần giảm tệ nhất cũng khác nhau, kể cả khi code không sai một dòng nào.' },
      ],
    },
  ],
};
