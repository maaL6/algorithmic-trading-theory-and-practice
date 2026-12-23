// Máy tính: xếp đúng hết, duyệt lệnh lẻ. Điện thoại: bỏ cả bảy vào một nhóm, bỏ qua mọi đề xuất.
const DUNG = { 'Săn Mã': 'Bạn tự quyết', 'Lá Chắn': 'Bạn dặn trước', 'Cố Vấn': 'Phần mềm chọn lệnh', 'Đèn Vàng': 'Bạn tự quyết' };
export async function choi(p, h, may) {
  for (let i = 0; i < 7; i++) {
    const ten = (await p.locator('.the.dang').innerText()).split('.')[0].trim();
    await p.locator('.nhom-nut', { hasText: may === 'may' ? DUNG[ten] ?? 'Phần mềm tự quyết' : 'Phần mềm chọn lệnh' }).click();
  }
  await h.bam('Ra ngoài từ 9 giờ tới 11 giờ');
  for (let i = 0; i < 8; i++) await h.bam(may === 'may' && i % 2 === 0 ? /^Duyệt$/ : 'Bỏ qua');
  await h.cho(100);
}
export async function phieu(p, h, may) { await h.keo(/^Số phần mềm vẫn gửi lệnh$/, may === 'may' ? 2 : 7); }
