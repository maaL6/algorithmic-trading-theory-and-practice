// Máy tính sửa đúng dòng nặng nhất trước, điện thoại sửa nhầm dòng overfitting rồi thử cỡ 500 hợp đồng.
export async function choi(p, h, may) {
  await h.chon('Trừ thuế và phí');
  await h.chon('Trừ slippage');
  await h.chon('Hợp đồng 140 triệu');
  await h.bam('Mở báo cáo thứ hai của trợ lý');
  await h.bam(may === 'may' ? /bars\[t\]\.low/ : /key=return_this_year/);
  for (const t of ['Khớp ở phút kế tiếp', 'Dùng bộ tham số chốt từ trước', 'Khớp dần theo order book', 'Cho lệnh tới trễ 2 giây']) {
    const o = p.locator('label.switch', { hasText: t });
    if (!(await o.locator('input').isChecked())) await o.click();
  }
  await h.cho();
  if (may === 'dt') await h.chon(/^500$/);
}
