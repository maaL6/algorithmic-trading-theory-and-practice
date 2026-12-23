import { nguyen, theo, trong } from '../kiem.js';

// Id của câu hỏi và phương án không được đổi: tiến độ đã lưu và lịch ôn tìm lại bằng id.
export default {
  phut: 9,
  kiemPhieu: (g) => trong(g, ['giu', 'nua', 'khong', 'lo']),
  // van: lượt thứ mấy. n: số bộ đã thử. buoc: 0 đang thử, 1 đã mở phần out-of-sample, 2 trợ lý đã mở thêm. quyet: rót tiền, paper trading hay bỏ. loiThe: mức alpha thật trong đám chấm cuối bài. daXong: số lượt đã chơi xong.
  kiemVan: theo({ van: (x) => nguyen(x, 1, 999), n: (x) => nguyen(x, 0, 1000), buoc: (x) => nguyen(x, 0, 2), quyet: (x) => x === null || trong(x, ['rot', 'giay', 'bo']), loiThe: (x) => nguyen(x, 0, 2), daXong: (x) => nguyen(x, 0, 999) }),
  tom: {
    y: 'Thử đủ nhiều bộ tham số thì thuật toán nào cũng có một backtest đẹp, kể cả khi nó chỉ tung đồng xu. Bạn chỉ nên tin khi kết quả in-sample, out-of-sample, paper trading và tài khoản nhỏ giống nhau.',
    choi: 'Thử vài trăm bộ tham số cho một thuật toán lạ, giữ bộ lãi nhất, mở phần out-of-sample rồi quyết định có rót 100 triệu đồng hay không.',
  },
  cauHoi: [
    {
      id: 'b31-m-hay-k',
      text: 'Có hai thuật toán chưa chạy [[trongmau|out-of-sample]]. M lãi 60% một năm, là bộ tốt nhất sau khi thử 500 bộ [[thamso|tham số]]. K lãi 18% một năm, chỉ chạy đúng một bộ, với lý do chọn đã ghi lại trước khi chạy. Bạn chỉ đủ thời gian kiểm tra một thuật toán. Bạn chọn cái nào?',
      options: [
        { id: 'k', right: true, text: 'K, vì 18% không bị thổi phồng do chọn lọc', why: 'K chỉ chạy một bộ đã chọn từ trước, nên con số của nó không được lợi gì từ việc chọn lọc. K vẫn có thể là thuật toán dở, nhưng 18% của K đáng tin hơn 60% của M.' },
        { id: 'm', text: 'M, vì 60% thì có trừ hao vẫn còn nhiều', why: 'Tung 500 đồng xu như trong bài này cũng ra được một bộ lãi khoảng 57%. Trừ phần may mắn đó đi thì M có thể chẳng còn gì.' },
        { id: 'nhu-nhau', text: 'Cái nào cũng được, vì cả hai đều chưa kiểm tra', why: 'Số lần đã thử là một thông tin quan trọng. Cả hai đều chưa kiểm tra, nhưng con số của M là con số đẹp nhất trong 500 lần thử, còn của K thì không.' },
        { id: 'gop', text: 'Thử K thêm 499 bộ cho công bằng rồi mới so sánh', why: 'Làm vậy thì K cũng mắc đúng vấn đề của M. Bạn sẽ có hai con số bị thổi phồng thay vì một.' },
      ],
    },
    {
      id: 'b31-hai-muoi-nhom',
      text: 'Một quỹ có 20 nhóm. Mỗi nhóm tự viết một thuật toán, rồi mở phần out-of-sample gồm 75 phiên đúng một lần. Nhóm đứng đầu lãi 50% quy ra năm, các nhóm khác nằm rải từ −50% tới 35%. Giám đốc muốn rót vốn cho nhóm đứng đầu, vì không nhóm nào mở quá một lần. Bạn nói gì với giám đốc?',
      options: [
        { id: 'van-lua', right: true, text: 'Cả quỹ đã mở 20 lần, nhóm đứng đầu có thể chỉ gặp may', why: 'Lấy 20 thuật toán không có alpha, mỗi phiên lên xuống khoảng 1%, cho chạy trên 75 phiên thì thuật toán đứng đầu trung bình cũng lãi khoảng 54%. Phải cho nhóm này chạy trên giá mới rồi hãy rót vốn.' },
        { id: 'dung-luat', text: 'Đồng ý, vì nhóm nào cũng giữ đúng luật chỉ mở một lần', why: 'Xét từng nhóm thì đúng luật thật. Nhưng giám đốc lại chọn ra nhóm đẹp nhất trong 20 nhóm, và chính bước chọn đó làm con số bị thổi phồng.' },
        { id: 'chia-deu', text: 'Chia đều vốn cho cả 20 nhóm để khỏi phải chọn', why: 'Kết quả của các nhóm rải từ −50% tới 50% quanh số 0, giống hệt như do may rủi. Chia đều thì chắc chắn vẫn mất phí, mà chưa nhóm nào chứng minh được là mình có alpha.' },
        { id: 'mo-lai', text: 'Cho nhóm đứng đầu chạy lại 75 phiên đó một lần nữa', why: 'Dữ liệu cũ, thuật toán cũ thì chỉ ra đúng con số cũ. Muốn biết thêm, bạn cần những phiên mà chưa ai chạy.' },
      ],
    },
    {
      id: 'b31-luat-lai-suat',
      text: 'Đầu năm 2023, bạn viết một thuật toán và để riêng dữ liệu năm 2022 làm phần out-of-sample. Bạn thêm một luật: khi lãi suất tăng nhanh thì ngừng mua. Chạy trên năm 2022, kết quả rất đẹp. Con số này đáng tin tới đâu?',
      options: [
        { id: 'biet-truoc', right: true, text: 'Ít đáng tin, vì khi viết luật bạn đã biết 2022 ra sao', why: 'Thuật toán chưa thấy năm 2022, nhưng bạn thì thấy rồi: lãi suất tăng và giá lao dốc. Bạn viết luật khi đã biết đáp án, nên phải chờ những tháng chưa xảy ra mới kiểm tra được.' },
        { id: 'tin', text: 'Đáng tin, vì chưa hề dùng dữ liệu 2022 để tối ưu tham số', why: 'Đúng là tham số chưa đụng tới năm 2022, nhưng ý tưởng thì có. Dữ liệu là out-of-sample với thuật toán chưa chắc đã là out-of-sample với người viết ra nó.' },
        { id: 'cam', text: 'Không đáng tin, vì thuật toán không được dùng lãi suất', why: 'Lãi suất là dữ liệu công khai nên dùng được. Vấn đề nằm ở cách kiểm tra, còn bản thân luật này vẫn có thể đúng.' },
        { id: 'them-nam', text: 'Đáng tin, nếu gộp thêm năm 2021 vào phần kiểm tra', why: 'Năm 2021 giá tăng mạnh thì bạn cũng đã biết rồi. Thêm một năm đã biết không làm cho phần kiểm tra khách quan hơn.' },
      ],
    },
  ],
};
