import { nguyen, so, theo, trong } from '../kiem.js';

const VON = [2, 3.75, 5, 7.5];

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 9,
  kiemPhieu: (g) => g !== null && typeof g === 'object' && trong(g.von, VON) && nguyen(g.can, 0, 100),
  kiemVan: theo({
    doi: (x) => nguyen(x, 0, 999), nam: (x) => nguyen(x, 0, 20), van: (x) => typeof x === 'boolean', von: (x) => so(x, 1, 20), thay: (x) => typeof x === 'boolean',
    chi: (x) => so(x, 10, 60), lai: (x) => so(x, 5, 25), dao: (x) => so(x, 0, 30), he: (x) => so(x, 0.5, 2), nguoi: (x) => trong(x, ['sach', 'nay']),
  }),
  tom: {
    y: 'Muốn sống bằng giao dịch thuật toán thì cần vốn, kiến thức tài chính, kỹ năng lập trình và bốn điều kiện khác. Số vốn tính theo công thức của sách chỉ là mức sàn, vì sẽ có những năm lỗ.',
    choi: 'Chọn số vốn để nghỉ việc, chạy thử từng năm trong 20 năm, rồi tìm mức vốn mà chỉ 5 trong 100 người hết tiền.',
  },
  cauHoi: [
    {
      id: 'b55-muoi-lam-trieu',
      text: 'Một người bạn tiêu 15 triệu đồng mỗi tháng và tin rằng mình lãi trung bình 12% mỗi năm, còn lạm phát là 4%. Bạn ấy hỏi cần bao nhiêu vốn để sống bằng giao dịch. Bạn trả lời thế nào?',
      options: [
        { id: 'san', right: true, text: 'Ít nhất 2,25 tỷ, và phải có thêm phần dự phòng', why: '15 triệu mỗi tháng là 0,18 tỷ mỗi năm, và 0,18 ÷ (12% − 4%) = 2,25 tỷ. Phép chia này coi như năm nào cũng lãi đúng 12%, nên đó chỉ là mức sàn. Gặp vài năm lỗ sớm là không đủ.' },
        { id: 'mot-ruoi', text: '1,5 tỷ, vì 12% của 1,5 tỷ là vừa đủ 180 triệu', why: 'Năm đầu thì đủ. Nhưng năm sau giá cả tăng 4% mà vốn vẫn đứng yên, nên mỗi năm phải tiêu lẹm vào vốn một chút, và càng về sau càng nhiều.' },
        { id: 'an-toan', text: '2,25 tỷ là an toàn, vì công thức đã trừ lạm phát', why: 'Công thức có trừ lạm phát nhưng không tính tới những năm lỗ. Lãi trung bình 12% vẫn có thể gồm một năm −15%, mà năm đó bạn ấy vẫn phải rút tiền sinh hoạt.' },
        { id: 'chin-tram', text: '900 triệu, rồi dùng leverage cho đủ mức lãi', why: 'Leverage nhân cả lãi lẫn lỗ, nên kết quả dao động mạnh hơn và bạn ấy dễ hết tiền sớm hơn. Con số trong công thức của sách là vốn của chính mình.' },
      ],
    },
    {
      id: 'b55-luong-thang',
      text: 'Thuật toán của bạn lãi trung bình 15% mỗi năm, [[sharpe|Sharpe ratio]] bằng 1. Người nhà hỏi: “Vậy tháng nào con cũng mang về được 25 triệu chứ?” Câu trả lời nào đúng nhất?',
      options: [
        { id: 'khong-deu', right: true, text: 'Không, cứ 10 tháng thì khoảng 4 tháng lỗ', why: 'Sharpe tính theo năm bằng 1 thì tính theo tháng chỉ còn khoảng 0,29, nên xác suất một tháng bị lỗ là gần 39%. Tiền sinh hoạt phải lấy từ một khoản để sẵn, không thể chờ lãi của từng tháng.' },
        { id: 'deu', text: 'Được, vì 15% mỗi năm tức là hơn 1% mỗi tháng', why: 'Hơn 1% là trung bình của rất nhiều tháng. Còn từng tháng thì lúc +6%, lúc −4%, gần như ngẫu nhiên.' },
        { id: 'thang-lo', text: 'Được, vì tháng nào lỗ thì tháng sau sẽ bù lại', why: 'Kết quả tháng sau không phụ thuộc vào việc tháng trước lãi hay lỗ. Có thể lỗ ba tháng liền mà thuật toán vẫn hoạt động đúng như lúc backtest.' },
        { id: 'hong', text: 'Không, và hễ có một tháng lỗ thì nên dừng thuật toán', why: 'Vế đầu đúng, vế sau sai. Gần 4 trong 10 tháng là tháng lỗ, nên làm vậy thì chỉ sau vài tháng bạn đã dừng thuật toán vì một chuyện bình thường.' },
      ],
    },
    {
      id: 'b55-nam-tram-trieu',
      text: 'Bạn thạo Python, còn yếu về tài chính, có 500 triệu đồng và một công việc ổn định. Bạn muốn theo nghề giao dịch thuật toán. Bước tiếp theo nào hợp lý nhất?',
      options: [
        { id: 'giu-viec', right: true, text: 'Giữ việc, chạy một desk nhỏ và tìm người giỏi tài chính làm cùng', why: 'Lương lo phần sinh hoạt nên vốn không bị rút dần, và bạn có thời gian để chứng minh mình có lãi trong dài hạn. Mảng còn thiếu thì tìm người làm cùng sẽ nhanh hơn tự học hết, và sách cũng kết luận như vậy (tr. 218).' },
        { id: 'nghi', text: 'Nghỉ việc để dồn hết thời gian cho nghiên cứu', why: 'Nếu tiêu 25 triệu mỗi tháng thì 500 triệu hết trong chưa đầy hai năm, có khi trước cả lúc bạn biết thuật toán có kiếm được tiền hay không.' },
        { id: 'vay', text: 'Vay thêm cho đủ 3,75 tỷ rồi nghỉ việc', why: 'Con số 3,75 tỷ là vốn của chính mình. Nếu là vốn vay thì mỗi năm còn phải trả lãi vay, nên phần còn lại để sống ít đi hẳn.' },
        { id: 'hoc-het', text: 'Học xong tài chính và quản trị máy chủ rồi mới bắt đầu', why: 'Không có một desk nhỏ để thử thì khó biết mình còn thiếu gì. Thuật toán cũng kém dần theo thời gian, nên lúc nào cũng còn thứ phải học.' },
      ],
    },
  ],
};
