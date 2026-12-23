export async function choi(p, h, may) {
  if (may === 'may') { // đoán: đóng ngay
    await h.bam('Xem theo thang của sách');
    await h.bam('Chạy tới cuối phiên');
    await h.bam('Bỏ giao dịch thỏa thuận ra'); await h.bam('So với giá trị giao dịch cả sàn'); await h.bam('Cộng thêm phần hợp đồng tương lai');
    await h.bam('Đứng ngoài');
    await h.chon('8.000'); await h.chon('15.000');
  } else { // đoán: chờ tới 11:30, rồi long ngay theo bản tin
    await h.bam('Chạy tới cuối phiên');
    await h.bam('Xem theo thang của sách'); await h.bam('Thu khung lại vừa đường vẽ');
    await h.bam(/^Long$/);
    await h.chon('40.000');
  }
}
