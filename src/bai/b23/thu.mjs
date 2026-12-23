export async function choi(p, h, may) {
  if (may === 'may') { await h.chon('300'); await h.keo(/^Chu kỳ$/, 60); await h.bam(/^Có người gom: 300 cổ phiếu mỗi 60 giây/); await h.bam('Chờ xem thêm một giờ'); }
  else { await h.keo(/^Chu kỳ$/, 45); await h.bam(/^Có người gom: 100/); await h.bam('Không có ai gom'); await h.bam('Tin luôn và mua theo ngay'); }
  await h.chon('±3');
  await h.chon('200 tới 400');
  await h.chon('±6');
}
