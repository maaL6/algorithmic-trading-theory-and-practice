// Máy tính: chọn nhầm người mới, kỹ sư. Điện thoại: chọn đúng ba khách.
const PHIEU = { may: ['Người mới.', 'Kỹ sư phần mềm.', 'Nhà đầu tư 12 năm.'], dt: ['Quỹ lớn.', 'Quỹ ETF.', 'Nhà đầu tư 12 năm.'] };
export async function phieu(p, h, may) {
  for (const t of PHIEU[may]) await p.locator('.slip .choice', { hasText: t }).click();
}
export async function choi(p, h, may) {
  await h.bam('Sổ ghi lệnh sau khi trừ phí ra sao?');
  const quyet = may === 'may'
    ? { 'Người mới': 'Nhận', 'Quỹ lớn': 'Từ chối', 'Kỹ sư phần mềm': 'Nhận', 'Quỹ ETF': 'Hẹn lại', 'Tiến sĩ toán': 'Nhận', 'Nhà đầu tư 12 năm': 'Từ chối' }
    : { 'Người mới': 'Từ chối', 'Quỹ lớn': 'Nhận', 'Kỹ sư phần mềm': 'Từ chối', 'Quỹ ETF': 'Nhận', 'Tiến sĩ toán': 'Hẹn lại', 'Nhà đầu tư 12 năm': 'Nhận' };
  for (const [ten, q] of Object.entries(quyet)) {
    await p.locator('.b54-cho button', { hasText: ten }).click();
    if (ten !== 'Người mới') await h.bam('Luật có viết ra giấy được không?');
    await p.locator('.b54-ho-so .segments label', { hasText: q }).click();
  }
  await h.bam('Chốt và xem sáu tháng sau');
  await h.doiToi('Sáu tháng sau');
  await h.keo(/^Số round trip mỗi phiên$/, 8);
  await h.keo(/^Lãi mỗi round trip, trước phí$/, may === 'may' ? 1.6 : 1.2);
}
