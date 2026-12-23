export async function choi(p, h, may) {
  if (may === 'may') {
    await h.chon('Giao dịch nội bộ, 5 điểm'); await h.bam('Chạy thử một ngày');       // dừng
    await h.chon('Dữ liệu thị trường, 30 điểm'); await h.bam('Chạy thử một ngày');     // chạy, thừa một gói
    await h.bam('Bỏ gói thừa rồi chạy lại');
    await h.bam('Mua cho thuật toán P/E thấp');
    await h.chon('Dữ liệu thị trường, 30 điểm'); await h.chon('Báo cáo tài chính, 35 điểm'); await h.bam('Chạy thử một ngày'); // mua nhầm
    await h.chon('Cổ tức và cổ phiếu thưởng, 10 điểm'); await h.bam('Chạy thử một ngày');
    await h.bam('Mua cho thuật toán Vượt thị trường');
    await h.chon('Dữ liệu thị trường, 30 điểm'); await h.bam('Chạy thử một ngày');     // dừng
    await h.chon('Chỉ số thị trường, 5 điểm'); await h.bam('Chạy thử một ngày');
  } else { // mua bừa cho hết điểm
    for (const g of ['Dữ liệu thị trường, 30 điểm', 'Dữ liệu vĩ mô, 10 điểm', 'Giá hàng hóa, 10 điểm', 'Giao dịch khối ngoại, 5 điểm']) await h.chon(g);
    await h.bam('Chạy thử một ngày'); await h.bam('Mua cho thuật toán P/E thấp');
    for (const g of ['Dữ liệu thị trường, 30 điểm', 'Báo cáo tài chính, 35 điểm', 'Cổ tức và cổ phiếu thưởng, 10 điểm']) await h.chon(g);
    await h.bam('Chạy thử một ngày'); await h.bam('Mua cho thuật toán Vượt thị trường');
    for (const g of ['Dữ liệu thị trường, 30 điểm', 'Chỉ số thị trường, 5 điểm', 'Cổ tức và cổ phiếu thưởng, 10 điểm', 'Dữ liệu vĩ mô, 10 điểm']) await h.chon(g);
    await h.bam('Chạy thử một ngày');
  }
}
