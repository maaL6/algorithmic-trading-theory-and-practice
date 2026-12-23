// Chữ của phần giám sát. Bản tiếng Anh ở chu.en.js, cùng khóa. Con số tính tiền nằm ở mo-phong.js.
export const VIEC = { yen: 'Để thuật toán tự chạy', dung: 'Dừng hệ thống rồi tự đóng vị thế', tay: 'Tự đóng vị thế, thuật toán vẫn chạy' };

export const TRUC_CHU = {
  sotruot: {
    log: ['Đang long 1, giá vào 1.040,0', 'Lãi lỗ: −2,2', 'Tick cuối cách đây 1 giây'], cty: ['Vị thế: long 1', 'Lệnh chờ: không có', 'Giá: 1.037,8'],
    hoi: 'Bạn đang lỗ 2,2 điểm và giá vẫn xuống. Stop-loss đặt ở 3 điểm.',
    kq: {
      yen: 'Giá xuống 1.037,0 và thuật toán cắt lỗ đúng mức đã đặt. Bạn mất 3 điểm, đúng số bạn đã chấp nhận từ đầu.',
      dung: 'Lần này bạn đỡ được 0,8 điểm. Nhưng buổi chạy thử phải dừng ở 10:20, và bạn đã bỏ luật stop-loss của chính mình để làm theo cảm giác. Hệ thống không hỏng gì nên không có lý do để dừng.',
      tay: 'Bạn đóng vị thế nên tài khoản không còn giữ gì, nhưng thuật toán không biết và vẫn tưởng mình đang long 1. Giá tới 1.037,0 thì nó gửi lệnh bán 1 để cắt lỗ, thế là bạn thành ra short 1. Giá lên tới 1.042,0 bạn mới nhìn thấy và mất thêm 5 điểm.',
    },
  },
  cholenh: {
    log: ['Cắt lỗ, đã gửi lệnh bán 1', 'Trạng thái: PENDING_NEW, tức là đã gửi mà chưa khớp', 'Gửi cách đây 1 giây'], cty: ['Vị thế: long 1, lãi lỗ −3,2', 'Lệnh chờ: bán 1'],
    hoi: 'Lỗ đã quá 3 điểm mà vị thế vẫn còn đó.',
    kq: {
      yen: 'Một giây sau thì lệnh khớp, và bạn lỗ 3,3 điểm. Vị thế còn đó chỉ vì sàn chưa kịp báo khớp.',
      dung: 'Lệnh của thuật toán đã nằm trên sàn, nên bạn dừng hệ thống cũng không rút nó về được. Lệnh đó khớp, rồi lệnh của bạn cũng khớp, thành ra bán 2 trong khi chỉ có 1. Bạn mất thêm 2 điểm để đóng hợp đồng thừa.',
      tay: 'Cả hai lệnh cùng khớp nên bạn bị dư ra một vị thế short 1. Thuật toán tưởng mình không còn giữ gì nên lại mở vị thế mới. Tới khi dọn xong thì bạn mất thêm 4 điểm.',
    },
  },
  treo: {
    log: ['Đang short 1, lãi lỗ −2,9', 'Tick cuối cách đây 4 phút'], cty: ['Vị thế: short 1, lãi lỗ −5,8', 'Lệnh chờ: không có'],
    hoi: 'Bạn đang lỗ gần gấp đôi stop-loss mà không có lệnh cắt lỗ nào.',
    kq: {
      yen: 'Chương trình đã treo từ 13:36. Nó không nhận được giá nên không cắt lỗ. Giá lên tiếp, tới lúc bạn chịu đóng thì đã lỗ 14 điểm.',
      dung: 'Bạn dừng hệ thống, kiểm tra thấy không còn lệnh chờ rồi đóng vị thế, lỗ 6 điểm. Bạn mất gấp đôi stop-loss, nhưng khoản lỗ dừng lại ở đó.',
      tay: 'Bạn đóng vị thế và lỗ 6 điểm. Nửa tiếng sau, chương trình chạy lại đúng lúc giá ở đỉnh. Nó vẫn nhớ là mình đang short 1 và lỗ nặng, nên gửi ngay lệnh mua 1. Hợp đồng thừa đó làm bạn mất thêm 4 điểm.',
    },
  },
  lechso: {
    log: ['Không giữ vị thế nào', 'Lệnh cuối: mua 1, chưa có tin khớp', 'Tick cuối cách đây 1 giây'], cty: ['Vị thế: long 1, lãi lỗ +1,0', 'Lệnh chờ: không có'],
    hoi: 'Log vẫn chạy đều, nhưng hai bên báo khác nhau.',
    kq: {
      yen: 'Thuật toán tưởng mình không giữ gì nên không theo dõi vị thế này, tức là vị thế không có stop-loss. Giá xuống 9 điểm, và bạn đang lãi 1 thành lỗ 8.',
      dung: 'Bạn đóng vị thế khi còn lãi 1 điểm, rồi mới đi tìm lý do tin khớp không về. Khi hai bên báo khác nhau, con số ở công ty chứng khoán mới là tiền thật.',
      tay: 'Vị thế lạ đã đóng và bạn lãi 1 điểm. Nhưng thuật toán vẫn chưa nhận được tin khớp, nên lệnh sau lại lệch y như vậy và bạn mất 3 điểm.',
    },
  },
  cuoingay: {
    log: ['Đang long 1, lãi lỗ +3,6', 'Tick cuối lúc 14:29:41', 'Không có dòng “Close ATC”'], cty: ['Vị thế: long 1, lãi lỗ +3,6', 'Lệnh chờ: không có', 'Đang trong đợt ATC'],
    hoi: 'Đáng lẽ từ 14:29:50 thuật toán đã phải gửi lệnh đóng vị thế cuối ngày.',
    kq: {
      yen: 'Hết 14:45 mà vị thế vẫn còn, và không có gì theo dõi nó qua đêm. Sáng hôm sau giá mở cửa thấp hơn 12 điểm, nên bạn đang lãi 3,6 thành lỗ 8,4.',
      dung: 'Bạn dừng hệ thống, tự đặt lệnh ATC và giữ được 3,4 điểm. Ngày mai bạn chỉ bật lại khi đã biết vì sao log dừng từ 14:29:41.',
      tay: 'Bạn đóng được vị thế và lãi 3,4 điểm. Sáng hôm sau thuật toán chạy lại mà vẫn nhớ mình đang long 1, nên gửi lệnh bán 1 để đóng một vị thế không còn nữa. Bạn mất 4 điểm.',
    },
  },
};
