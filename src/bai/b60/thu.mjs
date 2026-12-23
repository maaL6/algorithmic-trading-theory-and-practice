// Máy tính nạp vừa đủ 29 triệu rồi bị từ chối lệnh; điện thoại nạp 120 triệu rồi gặp lỗi với bốn hợp đồng.
export async function phieu(p, h, may, so) {
  const o = p.locator('#b60-phieu');
  if (may === 'dt' || so === '1') await h.keo(o, so === '2' ? 36 : 120);
}
export async function choi(p, h) {
  for (const n of ['Hai', 'Ba', 'Tư', 'Năm', 'Sáu']) { const b = p.getByRole('button', { name: `Chạy thứ ${n}` }); if (await b.count()) await h.bam(`Chạy thứ ${n}`); }
  const o = p.locator('#b60-lai');
  await h.keo(o, 31);
  await h.bam(/^Chạy lại tuần này/);
  await h.keo(o, 36);
  await h.bam(/^Chạy lại tuần này/);
  await h.bam('Chốt 36 triệu');
  await h.chon('4 tuần'); await h.chon('12 tuần');
}
