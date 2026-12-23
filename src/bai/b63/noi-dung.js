import { mang, nguyen, so, theo, trong } from '../kiem.js';

const dong = Array.from({ length: 9 }, (_, i) => `d${i}`);

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 12,
  kiemPhieu: (g) => trong(g, ['khong', 'mot', 'bon', 'nam']),
  kiemVan: theo({
    chang: (x) => nguyen(x, 1, 2), lech: (x) => so(x, 0, 85.5), dau: (x) => mang(x, (d) => trong(d, dong), 9), cham: (x) => x === true,
    ma: (x) => typeof x === 'string' && x.length < 20000, dat: (x) => x === true, truot: (x) => nguyen(x, 1, 3), ban: (x) => trong(x, ['chep', 'sua']),
  }),
  thuatNgu: {
    nhatkymay: ['Log', 'File mà chương trình tự ghi lại từng việc nó làm, kèm theo giờ. Khi thấy có gì lạ thì bạn nên mở file này ra xem trước tiên.'],
    nhan: ['Kernel', 'Tiến trình Python chạy phía sau một Jupyter notebook. Khi bạn tắt kernel thì chương trình dừng và mọi biến trong bộ nhớ đều mất.'],
  },
  tom: {
    y: 'Log ra đều chỉ cho biết chương trình còn chạy, chưa cho biết nó tính đúng. Khi đọc log, bạn phải xét xem từng con số có thể đúng hay không, và phải so vị thế trong code với vị thế trên sàn.',
    choi: 'Tìm những dòng không thể đúng trong đoạn log của sách, rồi sửa ba lỗi trong phần code quản lý vị thế cho tới khi đạt cả bảy test.',
  },
  cauHoi: [
    {
      id: 'b63-sma-500',
      text: 'Một thuật toán khác dùng [[sma|SMA]] 500 tick trên hợp đồng VN30. Cả ngày hôm đó giá chỉ dao động trong khoảng 30 điểm, nhưng trong [[nhatkymay|log]] có một tick mà SMA thay đổi tới 0,40 điểm. Bạn kết luận thế nào?',
      options: [
        { id: 'khong-the', right: true, text: 'Không thể đúng, vì một tick chỉ làm SMA đổi tối đa 0,06 điểm', why: 'Giá mới và giá cũ vừa bị loại ra chênh nhau nhiều nhất 30 điểm, chia cho 500 thì được 0,06. Muốn SMA đổi 0,40 thì hai giá phải chênh nhau 200 điểm. Như vậy là hàm tính sai, hoặc dữ liệu đưa vào bị sai.' },
        { id: 'ngan', text: 'Bình thường, vì SMA 500 tick thì ngắn nên thay đổi mạnh', why: 'SMA 500 tick ngắn hơn SMA 2.000 tick bốn lần nên có thể đổi nhanh gấp bốn, nhưng trong ngày hôm đó cũng chỉ tới 0,06 điểm. SMA phải ngắn cỡ 75 tick thì mới đổi được 0,40.' },
        { id: 'tin-lon', text: 'Có thể vừa có lệnh lớn làm giá nhảy, nên SMA nhảy theo', why: 'Lệnh lớn có thể đẩy giá đi, nhưng cả ngày giá chỉ dao động trong 30 điểm. Dù giá có nhảy hết 30 điểm trong một tick thì khi tính SMA vẫn phải chia cho 500.' },
        { id: 'lam-tron', text: 'Do số in ra đã được làm tròn tới hai chữ số thập phân', why: 'Làm tròn chỉ làm khoảng cách giữa hai số lệch đi nhiều nhất 0,01 điểm. Ở đây SMA đổi 0,40 điểm, gấp bốn mươi lần mức đó.' },
      ],
    },
    {
      id: 'b63-doi-tham-so',
      text: 'Thuật toán đang giữ một [[vithe|vị thế]] lỗ. Bạn mở file config, đổi stop-loss từ 3 xuống 2 điểm rồi bấm lưu. Năm phút sau, vị thế đã lỗ 2,6 điểm mà thuật toán vẫn chưa đóng. Khả năng nào cao nhất?',
      options: [
        { id: 'nhan-cu', right: true, text: 'Thuật toán vẫn dùng số 3 mà nó đã đọc lúc khởi động', why: 'Khi bạn lưu file, các biến đang nằm trong bộ nhớ không đổi theo. Sách hướng dẫn phải khởi động lại kernel thì chương trình mới đọc config mới (tr. 250). Trước khi làm vậy, bạn hãy kiểm tra xem chạy lại rồi nó có còn nhớ vị thế đang giữ không.' },
        { id: 'san', text: 'Sàn từ chối lệnh cắt lỗ vì vị thế đang lỗ', why: 'Sàn không quan tâm bạn đang lãi hay lỗ, nó chỉ nhận lệnh mua và lệnh bán. Hơn nữa, nếu có lệnh bị từ chối thì trong log phải có dòng ghi đã gửi lệnh.' },
        { id: 'sma', text: 'Giá chưa cắt qua SMA nên thuật toán chưa được phép đóng', why: 'SMA chỉ dùng để mở vị thế. Khi đang có vị thế, thuật toán chỉ xét hai ngưỡng take-profit và stop-loss, và xét lại ở mỗi tick.' },
        { id: 'cho', text: 'Nó chờ lỗ đủ 3 điểm, rồi từ vị thế sau sẽ tự dùng số mới', why: 'Đúng là nó sẽ đóng khi lỗ 3 điểm, nhưng ở vị thế sau nó vẫn dùng số 3. Nếu bạn không khởi động lại thì số 2 chỉ nằm trong file.' },
      ],
    },
    {
      id: 'b63-tat-nhan',
      text: 'Lúc 14 giờ 10, thuật toán đang [[vitheban|short]] 1 hợp đồng. Bạn có việc bận nên tắt [[nhan|kernel]]. Màn hình hiện KeyboardInterrupt, đúng như sách tả là đã dừng thành công. Chuyện gì xảy ra với vị thế đó?',
      options: [
        { id: 'con', right: true, text: 'Nó vẫn còn trên sàn mà không ai canh, bạn phải tự đóng', why: 'Tắt kernel thì chỉ có chương trình dừng lại. Đoạn code đóng vị thế lúc 14:29:50 nằm trong chính chương trình bạn vừa tắt, nên hôm nay nó sẽ không chạy. Bạn phải vào app của công ty chứng khoán để đóng.' },
        { id: 'atc', text: 'Tới 14:29:50 thuật toán sẽ đóng nó bằng lệnh ATC', why: 'Việc đó do đoạn code ở tr. 254–255 làm, mà đoạn code này không còn chạy nữa. Lệnh ATC chưa hề được gửi đi.' },
        { id: 'dong-ngay', text: 'Nó được đóng ngay lúc bạn tắt, nên mới báo thành công', why: 'KeyboardInterrupt chỉ là cách Python báo rằng có người ngắt chương trình. Không có lệnh nào được gửi lên sàn vào lúc đó.' },
        { id: 'cat-lo', text: 'Nó vẫn còn, nhưng có sẵn một lệnh cắt lỗ 3 điểm chờ trên sàn', why: 'Code trong sách không gửi trước lệnh cắt lỗ. Nó tự xem giá ở từng tick rồi mới gửi lệnh, nên khi chương trình dừng thì cũng không còn stop-loss nữa.' },
      ],
    },
  ],
};
