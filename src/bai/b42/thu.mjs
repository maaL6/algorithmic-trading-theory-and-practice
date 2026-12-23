export async function choi(p, h, may) {
  await h.bam(may === 'may' ? 'Phí và thuế' : 'Lệnh khớp ở những mức giá cao dần');
  await h.chon('Đặt chờ ở 60.000');
  await h.chon('Chờ 5 phút, không đuổi giá');
  await h.chon('Xuống 800 đồng');
  await h.chon('Mua ngay', 1);
  await h.bam(/^Chạy cả bốn cách/);
  await h.chon('Vọt lên ngay');
  if (may === 'dt') { await h.chon('Chờ 5 phút, không đuổi giá'); await h.chon('Nhích dần'); }
}
