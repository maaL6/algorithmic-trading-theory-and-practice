import { so } from '../kiem.js';

const donBay = (x) => so(x, 0.5, 5);

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 10,
  kiemPhieu: donBay,
  kiemVan: (p) => Array.isArray(p.levels) && p.levels.length > 0 && p.levels.every(donBay),
  tom: {
    y: 'Leverage cao hơn chưa chắc đã lãi nhiều hơn. Kelly criterion cho biết mức leverage giúp vốn tăng nhanh nhất về lâu dài. Dùng quá mức đó thì tiền ít dần đi, và một thuật toán tốt cũng có thể thành thua lỗ.',
    choi: 'Kéo leverage để tìm mức làm 100 triệu đồng tăng nhiều nhất sau 3.000 lệnh, và xem 200 desk khác lãi lỗ ra sao ở cùng mức đó.',
  },
  cauHoi: [
    {
      id: 'b45-cuoc-40',
      text: 'Một trò cá cược có win rate 60%, thắng thì được thêm đúng số tiền đã cược, thua thì mất số tiền đó. Theo [[kelly|Kelly criterion]], mỗi lần nên cược 20% số vốn đang có. Một người bạn lại cược 40%, vì “đã có lợi thế thì cược gấp đôi cho nhanh”. Sau 300 lần cược, kết quả điển hình của người đó là gì?',
      options: [
        { id: 'mat-nua', right: true, text: 'Mất khoảng một nửa vốn', why: 'Tính theo log, mỗi lần cược 40% làm vốn thay đổi trung bình 0,6 × ln 1,4 + 0,4 × ln 0,6 = −0,24%. Sau 300 lần, kết quả nằm giữa (trung vị) là còn khoảng 48% vốn. Lợi thế của trò chơi vẫn còn nguyên, chỉ là người này cược quá tay.' },
        { id: 'gap-doi', text: 'Lãi gấp đôi người cược 20%', why: 'Cược nhiều hơn thì mỗi lần thắng được nhiều hơn, nhưng phần thiệt hại của mỗi lần thua còn tăng nhanh hơn. Đã qua mức Kelly thì càng cược thêm, lãi càng ít đi.' },
        { id: 'it-hon', text: 'Vẫn lãi, chỉ ít hơn người cược 20% một chút', why: 'Qua khỏi đỉnh, đường cong Kelly đi xuống rất nhanh. Khi cược gấp đôi mức Kelly thì tốc độ tăng vốn đã về quanh số 0, và riêng trò này thì hơi âm.' },
        { id: 'chay', text: 'Trắng tay ngay trong vài chục lần đầu', why: 'Mỗi lần thua chỉ mất 40% số vốn còn lại nên vốn không về hẳn 0. Đúng là nó lên xuống dữ dội: trong 50 lần đầu, khoảng 3 trên 10 người có lúc còn dưới 5% vốn. Nhưng đó không phải là kết quả điển hình.' },
      ],
    },
    {
      id: 'b45-ty-le-that',
      text: '[[kiemthu|Backtest]] cho thấy thuật toán có win rate 50%, nên bạn chạy với leverage 2,17 lần. Sau rất nhiều lệnh thật, bạn biết chắc win rate chỉ là 49%. Mỗi lệnh thắng vẫn lãi 2%, mỗi lệnh thua vẫn lỗ 1,84%. Bạn nên đổi leverage thế nào?',
      options: [
        { id: 'mot-mot', right: true, text: 'Hạ xuống khoảng 1,1 lần', why: '49% ÷ 1,84% − 51% ÷ 2% = 1,13. Win rate chỉ lệch một điểm phần trăm mà mức leverage tối ưu mất gần một nửa. Vì vậy backtest đẹp hơn thực tế là chuyện rất nguy hiểm.' },
        { id: 'giu', text: 'Giữ 2,17 lần, vì lệch một điểm phần trăm không đáng kể', why: 'Lợi thế của thuật toán này vốn rất mỏng: mỗi cặp một thắng một thua chỉ lãi 0,12%. Win rate giảm một điểm phần trăm là mất gần nửa lợi thế, nên 2,17 lần giờ đã gần gấp đôi mức tối ưu.' },
        { id: 'tang', text: 'Tăng lên để bù cho số lệnh thắng bị thiếu', why: 'Khi lợi thế nhỏ đi thì mức cược cũng phải nhỏ đi. Nếu tăng leverage lúc này, bạn sẽ đi quá đỉnh xa hơn nữa.' },
        { id: 'chut-xiu', text: 'Hạ một chút, còn khoảng 2,13 lần', why: '2,13 là kết quả khi giảm leverage theo đúng tỷ lệ 49 trên 50 của win rate. Nhưng Kelly là hiệu của hai số lớn gần bằng nhau, ở đây là 26,6 và 25,5, nên win rate chỉ đổi chút ít là kết quả đổi rất nhiều.' },
      ],
    },
    {
      id: 'b45-ky-vong-am',
      text: 'Một thuật toán có win rate 45%, mỗi lệnh thắng lãi 2%, mỗi lệnh thua lỗ 2%. Mức leverage nào giúp nó có lãi về lâu dài?',
      options: [
        { id: 'khong', right: true, text: 'Không mức nào, đừng chạy thuật toán này', why: '45% ÷ 2% − 55% ÷ 2% = −5. Kelly ra số âm nghĩa là không nên bỏ tiền vào. Leverage chỉ phóng to lợi thế đang có, chứ không tạo ra được lợi thế.' },
        { id: 'nho', text: 'Một mức nhỏ, khoảng 0,5 lần', why: 'Leverage nhỏ chỉ làm bạn lỗ chậm hơn, còn kỳ vọng của mỗi lệnh thì vẫn âm.' },
        { id: 'lon', text: '5 lần, để một lệnh thắng bù được nhiều lệnh thua', why: 'Leverage 5 lần làm cả lệnh thắng lẫn lệnh thua đều lớn gấp 5 lần, nên khoản lỗ sau khi bù trừ cũng lớn theo.' },
        { id: 'nhieu-lenh', text: '1 lần, miễn là chạy đủ nhiều lệnh', why: 'Chạy càng nhiều lệnh thì kết quả càng sát kỳ vọng, như bạn đã thấy ở bài 2. Mà kỳ vọng ở đây là số âm.' },
      ],
    },
  ],
};
