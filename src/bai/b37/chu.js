// Chữ của mô phỏng: tên market regime, bốn nhóm dữ liệu và bảy thẻ. Bản tiếng Anh ở chu.en.js, cùng khóa.
export const TEN = { len: 'tăng', xuong: 'giảm', ngang: 'đi ngang' };
export const NGAN = { len: 'tăng', xuong: 'giảm', ngang: 'ngang' }; // nhãn dưới cột, rất hẹp trên điện thoại
export const NHOM = {
  trong: ['In-sample', 'Đã dùng để viết và tối ưu luật'],
  sach: ['Quá khứ out-of-sample', 'Đã xảy ra, nhưng chưa ảnh hưởng gì tới luật'],
  toi: ['Dữ liệu tương lai', 'Chưa xảy ra vào lúc khóa luật'],
  lo: ['Tưởng là out-of-sample nhưng đã lộ', 'Luật được viết khi đã biết đáp án'],
};
export const THE = {
  chinh: ['Giá từ năm 1 tới năm 7, đã dùng để chọn số phiên tính trung bình', 'Dữ liệu đã dùng để tối ưu chỉ cho biết luật hợp với quá khứ tới mức nào.'],
  mai: ['Giá từ sáng mai trở đi, còn luật thì khóa từ tối nay', 'Tối nay chưa ai biết những giá này, kể cả bạn.'],
  sua: ['Ba tuần paper trading vừa rồi, nhưng sáng nay bạn đổi 12 phiên thành 10 phiên', 'Bạn đổi luật sau khi đã thấy kết quả của ba tuần đó, nên chúng trở thành dữ liệu in-sample. Muốn có forward test đúng nghĩa thì phải tính lại từ hôm nay.'],
  ket: ['Giá từ năm 8 tới năm 10, để riêng từ đầu và chưa ai mở ra', 'Đây là đoạn kiểm tra tốt nhất bạn có trong quá khứ, nhưng chỉ có một đoạn và chỉ nên mở một lần.'],
  nho: ['Giá từ năm 8 tới năm 10, chưa chạy thử, nhưng bạn nhớ năm 9 thị trường sập nên đã thêm một luật để tránh', 'Thuật toán chưa thấy năm 9, nhưng bạn thì thấy rồi. Luật vẫn được viết khi đã biết đáp án.'],
  taikhoan: ['Hai tháng tới của tài khoản nhỏ, giao dịch một hợp đồng, luật giữ nguyên', 'Dùng tiền thật hay paper trading thì đều là dữ liệu tương lai, miễn là luật đã khóa từ trước.'],
  chong: ['Nửa cuối năm 7, nằm trong cả phần in-sample lẫn phần out-of-sample', 'Hai phần chồng lên nhau thì phần dùng để kiểm tra đã lộ đáp án từ trước.'],
};
