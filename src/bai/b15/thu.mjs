export async function choi(p, h, may) {
  await h.bam('Mở tiếp tới 14/4');
  await h.bam(/^(Mở nốt tới 25\/5|Giữ lệnh)/); // nút nào hiện ra là tùy dự đoán: đã bán hay còn giữ
  await h.keo(/^Đặt bán ở/, may === 'may' ? 95500 : 90000);
  const chon = may === 'may' ? ['Cắt lỗ', 'Mua thêm 50 triệu', 'Giữ nguyên', 'Cắt lỗ', 'Giữ nguyên', 'Mua thêm 50 triệu'] : Array(6).fill('Mua thêm 50 triệu');
  for (let i = 0; i < 6; i++) { await h.bam(chon[i]); if (i < 5) await h.bam('Công ty tiếp theo'); }
  await h.chon(may === 'may' ? 'Nhẹ đi nhiều' : 'Không nhẹ hơn');
  await h.bam(/^Chạy 500 lần/);
}
